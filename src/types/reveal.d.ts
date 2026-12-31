declare module "reveal.js" {
  export default class Reveal {
    constructor(element: HTMLElement, options?: Record<string, unknown>);
    initialize(): Promise<void>;
    destroy(): void;
    on(eventName: string, callback: (event: { indexh: number }) => void): void;
    off(eventName: string, callback: (event: { indexh: number }) => void): void;
    next(): void;
    prev(): void;
    slide(indexh: number, indexv?: number, indexf?: number): void;
  }
}
