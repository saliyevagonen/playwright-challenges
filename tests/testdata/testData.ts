export const CHALLENGES = {
  c1: 'Try Challenge 1',
  c2: 'Try Challenge 2',
  c3: 'Try Challenge 3',
  c4: 'Try Challenge 4',
} as const;

export const USERS = {
  default: { email: 'test@example.com', password: 'password' },
  sequence: (i: number) => ({ email: `test${i}@example.com`, password: `password${i}` }),
};
