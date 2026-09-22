/** Same nested keys as `T`, every leaf a string — lets a locale file prove key parity with `en.ts` at compile time. */
export type DictionaryShape<T> = {
  [K in keyof T]: T[K] extends string ? string : DictionaryShape<T[K]>;
};
