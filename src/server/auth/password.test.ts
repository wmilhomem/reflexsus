import {describe, expect, it} from 'vitest';
import {hashPassword, verifyPassword} from './password';

describe('password (scrypt)', () => {
  it('gera hash no formato scrypt e valida a senha correta', async () => {
    const hash = await hashPassword('SenhaForte!123');
    expect(hash.startsWith('scrypt:')).toBe(true);
    expect(hash.split(':')).toHaveLength(3);
    await expect(verifyPassword('SenhaForte!123', hash)).resolves.toBe(true);
  });

  it('rejeita senha incorreta', async () => {
    const hash = await hashPassword('SenhaForte!123');
    await expect(verifyPassword('senha-errada', hash)).resolves.toBe(false);
  });

  it('usa salt aleatório (mesma senha gera hashes diferentes)', async () => {
    const [a, b] = await Promise.all([hashPassword('igual'), hashPassword('igual')]);
    expect(a).not.toBe(b);
  });

  it('rejeita hash malformado ou de outro algoritmo', async () => {
    await expect(verifyPassword('x', 'invalido')).resolves.toBe(false);
    await expect(verifyPassword('x', 'bcrypt:abc:def')).resolves.toBe(false);
    await expect(verifyPassword('x', 'scrypt:sem-hash')).resolves.toBe(false);
  });
});
