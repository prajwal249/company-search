export const normalize = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').replace(/\bpvt\b/g, 'private').replace(/\bltd\b/g, 'limited').trim()
/** Name without the trailing legal suffix */
export const core = (s: string) => normalize(s).replace(/( (private|limited|llp))+$/, '')
