import { describe, expect, it } from 'vitest';
import { DEFAULT_CONFIG, normalizeConfig, normalizeSecrets } from './config.js';

describe('normalizeConfig', () => {
  it('usa os padrões quando não há config salva', () => {
    expect(normalizeConfig(undefined)).toEqual(DEFAULT_CONFIG);
    expect(normalizeConfig({})).toEqual(DEFAULT_CONFIG);
  });

  it('preserva valores válidos e remove espaços do host', () => {
    expect(normalizeConfig({ host: ' 192.168.0.10 ', port: 5051, pollInterval: 5 })).toEqual({
      host: '192.168.0.10',
      port: 5051,
      pollInterval: 5,
    });
  });

  it('limita porta e intervalo aos intervalos aceitos', () => {
    const config = normalizeConfig({ host: '', port: 999999, pollInterval: 0 });
    expect(config.host).toBe(DEFAULT_CONFIG.host);
    expect(config.port).toBe(65535);
    expect(config.pollInterval).toBe(1);
  });
});

describe('normalizeSecrets', () => {
  it('remove espaços do token', () => {
    expect(normalizeSecrets({ token: ' abc ' })).toEqual({ token: 'abc' });
  });

  it('trata ausência de segredo como token vazio', () => {
    expect(normalizeSecrets(undefined)).toEqual({ token: '' });
    expect(normalizeSecrets({})).toEqual({ token: '' });
  });
});
