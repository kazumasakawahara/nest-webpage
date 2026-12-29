import { describe, expect, it } from 'vitest';
import { checkAssemblyPdf, isKubun, isSeikaiin, KUBUN_LABEL } from '../../src/lib/kubun';

describe('会員の区分', () => {
  it('名簿の区分は3つと、区分なし', () => {
    expect(isKubun('family')).toBe(true);
    expect(isKubun('supporter')).toBe(true);
    expect(isKubun('sanjo')).toBe(true);
    expect(isKubun('member')).toBe(true);
    expect(isKubun('admin')).toBe(false);
    expect(isKubun(null)).toBe(false);
  });

  it('正会員は家族と支援者', () => {
    expect(isSeikaiin('family')).toBe(true);
    expect(isSeikaiin('supporter')).toBe(true);
    expect(isSeikaiin('sanjo')).toBe(false);
    expect(isSeikaiin('member')).toBe(false);
  });

  it('画面に出す名前', () => {
    expect(KUBUN_LABEL.family).toBe('家族（正会員）');
    expect(KUBUN_LABEL.sanjo).toBe('賛助会員');
  });

  it('総会の資料は PDF だけ、20MB まで', () => {
    expect(checkAssemblyPdf(null)).not.toBeNull();
    expect(checkAssemblyPdf({ name: 'a.pdf', size: 0, type: 'application/pdf' })).not.toBeNull();
    expect(checkAssemblyPdf({ name: 'a.docx', size: 10, type: 'application/msword' })).not.toBeNull();
    expect(checkAssemblyPdf({ name: 'a.pdf', size: 21 * 1024 * 1024, type: 'application/pdf' })).not.toBeNull();
    expect(checkAssemblyPdf({ name: 'gian.pdf', size: 1000, type: 'application/pdf' })).toBeNull();
    expect(checkAssemblyPdf({ name: 'GIAN.PDF', size: 1000, type: '' })).toBeNull();
  });
});
