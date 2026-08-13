export interface ChatProvider {
    chat(prompt: string): Promise<string>; // every class implementing provider interface must have a chat method
}