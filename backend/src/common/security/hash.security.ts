import { compareSync, hashSync } from 'bcrypt';

export const generateHash = (
  plainText: string,
  salt: number = parseInt(process.env.SALT || '8'),
): string => {
  return hashSync(plainText, salt);
};

export const compareHash = (plainText: string, hashValue: string): boolean => {
  return compareSync(plainText, hashValue);
};
