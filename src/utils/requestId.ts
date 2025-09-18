export function generateRequestId(): string {
  const random = crypto.getRandomValues(new Uint32Array(4));
  const parts = Array.from(random).map((n) => n.toString(16).padStart(8, '0'));
  return parts.join('-');
}


