export function uniqueName(prefix, length = 5) {
  const letters = "abcdefghijklmnopqrstuvwxyz";
  let suffix = "";
  for (let i = 0; i < length; i++) {
    suffix += letters[Math.floor(Math.random() * letters.length)];
  }
  return `${prefix}${suffix}`;
}
