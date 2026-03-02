interface BuildMemory {
    myImages: string[];
    start(): void;
    randFunction(): string[];
}
export declare class Build implements BuildMemory {
    myImages: string[];
    constructor(arr: string[]);
    randFunction(): string[];
    start(): void;
}
export {};
//# sourceMappingURL=classes.d.ts.map