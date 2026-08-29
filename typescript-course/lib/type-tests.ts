/**
 * Tiny helpers for "did my type come out right?" checks.
 *
 * If a line like `type _ok = Expect<Equal<MyType, string>>` is red in the
 * editor, your type is not what you think it is. Fix the type, not the test.
 *
 * Python analog: this is like `assert MyType == str`, but it runs while
 * you type — not when the program runs.
 */

export type Equal<A, B> = [A] extends [B]
  ? [B] extends [A]
    ? true
    : false
  : false;

export type Expect<T extends true> = T;
