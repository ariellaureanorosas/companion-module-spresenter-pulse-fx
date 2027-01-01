import { describe, expect, it } from 'vitest';
import { clampInt, errorMessage, isRecord } from './util.js';

describe('isRecord', () => {
  it('aceita objetos simples', () => {
    expect(isRecord({})).toBe(true);
    expect(isRecord({ a: 1 })).toBe(true);
  });

  it('rejeita null, arrays e primitivos', () => {
    expect(isRecord(null)).toBe(false);
    expect(isRecord([])).toBe(false);
    expect(isRecord('texto')).toBe(false);
    expect(isRecord(42)).toBe(false);
    expect(isRecord(undefined)).toBe(false);
  });
});

describe('errorMessage', () => {
  it('usa a mensagem de um Error', () => {
    expect(errorMessage(new Error('falhou'))).toBe('falhou');
  });

  it('usa strings não vazias', () => {
    expect(errorMessage('erro direto')).toBe('erro direto');
  });

  it('cai para a mensagem genérica em valores vazios ou desconhecidos', () => {
    expect(errorMessage(new Error('   '))).toBe('Falha inesperada.');
    expect(errorMessage('')).toBe('Falha inesperada.');
    expect(errorMessage(null)).toBe('Falha inesperada.');
    expect(errorMessage({ code: 500 })).toBe('Falha inesperada.');
  });
});

describe('clampInt', () => {
  it('mantém valores dentro do intervalo, arredondando', () => {
    expect(clampInt(5050, 1, 65535, 5050)).toBe(5050);
    expect(clampInt(2.6, 1, 60, 2)).toBe(3);
  });

  it('limita aos extremos', () => {
    expect(clampInt(0, 1, 65535, 5050)).toBe(1);
    expect(clampInt(999999, 1, 65535, 5050)).toBe(65535);
  });

  it('converte strings numéricas e usa fallback para o resto', () => {
    expect(clampInt('8080', 1, 65535, 5050)).toBe(8080);
    expect(clampInt('abc', 1, 65535, 5050)).toBe(5050);
    expect(clampInt(undefined, 1, 60, 2)).toBe(2);
    expect(clampInt(Number.NaN, 1, 60, 2)).toBe(2);
  });
});
