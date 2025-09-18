const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz-';
const alphabetLength = alphabet.length;

export const generateId = (size = 10) => {
  let id = '';
  crypto.getRandomValues(new Uint8Array(size)).forEach((n) => {
    id += alphabet[n % alphabetLength];
  });
  return id;
};
