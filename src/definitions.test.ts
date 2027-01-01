import { describe, expect, it, vi } from 'vitest';
import { UpdateActions } from './actions.js';
import type { PluginState } from './api.js';
import { UpdateFeedbacks } from './feedbacks.js';
import type ModuleInstance from './main.js';
import { UpdatePresets } from './presets.js';
import { UpdateVariableDefinitions } from './variables.js';

const STATE: PluginState = {
  ok: true,
  version: '1.4.3',
  safetyLock: true,
  selection: { output: '0', layer: 5 },
  effects: [{ output: '0', layer: 5, mode: 'pulse', owner: 'external', startedAt: 10 }],
  outputs: [{ index: 0, name: 'Principal', disabledLayers: [] }],
  layers: [{ index: 5, name: 'Sobreposição' }],
};

function fakeInstance(snapshot: PluginState | null = STATE, connected = true) {
  const self = {
    snapshot,
    connected,
    setActionDefinitions: vi.fn(),
    setFeedbackDefinitions: vi.fn(),
    setPresetDefinitions: vi.fn(),
    setVariableDefinitions: vi.fn(),
  };
  return self as unknown as ModuleInstance & typeof self;
}

describe('definições registradas no Companion', () => {
  it('registra todas as actions', () => {
    const self = fakeInstance();
    UpdateActions(self);
    const definitions = self.setActionDefinitions.mock.calls[0][0];
    expect(Object.keys(definitions).sort()).toEqual([
      'safety_lock',
      'start',
      'stop',
      'stop_all',
      'toggle',
    ]);
  });

  it('registra presets cujas actions e feedbacks existem', () => {
    const self = fakeInstance();
    UpdatePresets(self);
    const [, presets] = self.setPresetDefinitions.mock.calls[0];
    expect(Object.keys(presets).sort()).toEqual([
      'hit_momentary',
      'pulse_momentary',
      'pulse_toggle',
      'safety_lock_toggle',
      'stop_all',
      'strobe_momentary',
      'strobe_toggle',
    ]);
    // O Hit não manda stop ao soltar: ele para sozinho após o decay.
    expect(presets.hit_momentary.steps[0].up).toEqual([]);
    expect(presets.strobe_momentary.steps[0].up).toHaveLength(1);
  });

  it('registra as variáveis', () => {
    const self = fakeInstance();
    UpdateVariableDefinitions(self);
    const definitions = self.setVariableDefinitions.mock.calls[0][0];
    expect(Object.keys(definitions)).toContain('connection');
    expect(Object.keys(definitions)).toContain('safety_lock');
    expect(Object.keys(definitions)).toHaveLength(8);
  });
});

describe('callbacks de feedback', () => {
  it('refletem o estado atual do plugin', () => {
    const self = fakeInstance();
    UpdateFeedbacks(self);
    const definitions = self.setFeedbackDefinitions.mock.calls[0][0];

    expect(
      definitions.effect_active.callback({
        options: { output: '', layer: -1, owner: 'external', mode: 'pulse' },
      }),
    ).toBe(true);
    expect(
      definitions.mode_is.callback({ options: { output: '', layer: -1, mode: 'strobe' } }),
    ).toBe(false);
    expect(definitions.safety_lock_on.callback()).toBe(true);
    expect(definitions.connection_failed.callback()).toBe(false);
  });

  it('sem estado conhecido, nada acende e a conexão consta como falha', () => {
    const self = fakeInstance(null, false);
    UpdateFeedbacks(self);
    const definitions = self.setFeedbackDefinitions.mock.calls[0][0];

    expect(
      definitions.effect_active.callback({
        options: { output: '', layer: -1, owner: 'any', mode: 'any' },
      }),
    ).toBe(false);
    expect(definitions.safety_lock_on.callback()).toBe(false);
    expect(definitions.connection_failed.callback()).toBe(true);
  });
});

describe('callbacks das actions', () => {
  const START_OPTIONS = {
    mode: 'strobe' as const,
    frequency: 2,
    color: 0x22d3ee,
    intensity: 85,
    target: 'full' as const,
    output: '',
    layer: -1,
    flashWidth: 50,
    thickness: 35,
    softness: 50,
    decayMs: 320,
    safetyLock: 'keep' as const,
  };

  function fakeWithApi(state: PluginState = STATE) {
    const self = fakeInstance(state) as ReturnType<typeof fakeInstance> & {
      api: Record<string, ReturnType<typeof vi.fn>>;
      runAction: ReturnType<typeof vi.fn>;
    };
    self.api = {
      start: vi.fn(async () => ({})),
      stop: vi.fn(async () => ({})),
      state: vi.fn(async () => state),
      setSafetyLock: vi.fn(async () => ({})),
    };
    self.runAction = vi.fn(async (_label: string, fn: () => Promise<unknown>) => fn());
    UpdateActions(self as unknown as ModuleInstance);
    return { self, definitions: self.setActionDefinitions.mock.calls[0][0] };
  }

  it('start aplica a trava antes de ligar, quando pedido', async () => {
    const { self, definitions } = fakeWithApi();
    await definitions.start.callback({ options: { ...START_OPTIONS, safetyLock: 'off' } });
    expect(self.api.setSafetyLock).toHaveBeenCalledWith(false);
    expect(self.api.start).toHaveBeenCalledTimes(1);
  });

  it('toggle desliga quando já há efeito deste módulo na camada', async () => {
    const { self, definitions } = fakeWithApi();
    await definitions.toggle.callback({ options: START_OPTIONS });
    expect(self.api.stop).toHaveBeenCalledWith({ output: '0', layer: 5, force: false });
    expect(self.api.start).not.toHaveBeenCalled();
  });

  it('toggle liga quando não há efeito deste módulo', async () => {
    const { self, definitions } = fakeWithApi({ ...STATE, effects: [] });
    await definitions.toggle.callback({ options: START_OPTIONS });
    expect(self.api.start).toHaveBeenCalledTimes(1);
    expect(self.api.stop).not.toHaveBeenCalled();
  });

  it('stop_all encerra todos os efeitos com força', async () => {
    const { self, definitions } = fakeWithApi();
    await definitions.stop_all.callback({ options: {} });
    expect(self.api.stop).toHaveBeenCalledWith({ output: '0', layer: 5, force: true });
  });

  it('safety_lock alterna a partir do estado atual', async () => {
    const { self, definitions } = fakeWithApi();
    await definitions.safety_lock.callback({ options: { action: 'toggle' } });
    expect(self.api.setSafetyLock).toHaveBeenCalledWith(false);
    await definitions.safety_lock.callback({ options: { action: 'on' } });
    expect(self.api.setSafetyLock).toHaveBeenLastCalledWith(true);
  });
});
