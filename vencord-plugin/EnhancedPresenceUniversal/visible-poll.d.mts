export function pollWhileVisible(read: () => void | Promise<void>, interval: number, options: { document: Document; timers?: typeof globalThis }): () => void;
