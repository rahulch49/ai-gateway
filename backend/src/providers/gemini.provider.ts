import { GoogleGenAI } from "@google/genai";
import type {ChatProvider} from "./provider.interface.js";

export class GeminiProvider implements ChatProvider {
    private client: GoogleGenAI;
    constructor() {
        this.client = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY!, 
        });
    };

    async chat(prompt: string): Promise<string> {
        console.log('chat starts here')
        const response = await this.client.interactions.create({
            model: 'gemini-3.6-flash',
            input: prompt,
        })
        console.log('response in provider==>', response.output_text)
        return response.output_text || ''
    }
}