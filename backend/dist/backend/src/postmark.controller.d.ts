import { PostmarkService } from './postmark.service.js';
export declare class PostmarkController {
    private readonly service;
    constructor(service: PostmarkService);
    analyse(id: string, body: any): {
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
    charter(id: string): any;
    open(id: string, body: any): {
        id: string;
        status: string;
        version: number;
        trace: any[];
        decisions: {
            version: number;
            action: string;
        }[];
    };
    deliver(id: string, body: any): any;
    seal(id: string): any;
    publish(id: string): any;
}
