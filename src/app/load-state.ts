export type LoadState<T> = | {kind: 'loading'} |{kind: 'error'; message: string} | {kind: 'ready'; data:T};
