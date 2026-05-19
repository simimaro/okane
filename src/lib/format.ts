export function fmtMan(n: number): string {
  const man = Math.round(n / 10000);
  if (Math.abs(man) >= 10000) {
    return `${(man / 10000).toFixed(2)}億`;
  }
  return `${man.toLocaleString()}万`;
}

export function fmtManYen(n: number): string {
  return fmtMan(n) + "円";
}
