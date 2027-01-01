export function parseCharter(input: any): {
    title: string;
    letters: any[];
    rules: any[];
    starts: any[];
    required: any[];
    forbidden: any[];
    alarm: any[];
    permits: any[];
    original: any;
};
export function requestedWord(c: any, word: any, rules?: any): any;
export function analyse(c: any): {
    fixed: string[];
    grounded: string[];
    classification: string;
    details: {
        word: string;
        grounded: boolean;
        rounds: {
            round: number;
            letters: any;
        }[];
        originless: any[];
        survivingRules: any;
    }[];
    graphs: any[];
};
export function canonicalCharter(c: any): any;
