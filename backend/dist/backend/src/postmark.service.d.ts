export declare class PostmarkService {
    private charters;
    private hearings;
    analyse(input: any): {
        charter: {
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
        analysis: {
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
    };
    saveCharter(id: string, input: any): {
        charter: {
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
        analysis: {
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
    };
    getCharter(id: string): any;
    open(id: string, startIndex?: number): {
        id: string;
        status: string;
        version: number;
        trace: any[];
        decisions: {
            version: number;
            action: string;
        }[];
    };
    deliver(id: string, letter: string): any;
    transition(id: string, status: string): any;
}
