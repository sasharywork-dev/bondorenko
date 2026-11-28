/** "View house →" -> { label: "View house", arrow: true } */
export function splitArrow(s: string): { label: string; arrow: boolean } {
  const m = s.match(/^(.*?)\s*→\s*$/);
  return m ? { label: m[1], arrow: true } : { label: s, arrow: false };
}
