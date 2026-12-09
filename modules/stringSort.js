export function sortStringsIgnoreSpaces(strings) {
  const copy = strings.slice();
  copy.sort((a, b) => {
    const left = a.replace(/\s+/g, '').toLowerCase();
    const right = b.replace(/\s+/g, '').toLowerCase();
    if (left < right) return -1;
    if (left > right) return 1;
    return 0;
  });
  return copy;
}
