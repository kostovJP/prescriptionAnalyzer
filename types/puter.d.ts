// Define the Puter SDK types properly
interface PuterAI {
  img2txt: (file: File) => Promise<any>;
  chat: (prompt: string) => Promise<any>;
  txt2speech: (text: string, options?: any) => Promise<any>;
}

interface PuterSDK {
  ai: PuterAI;
  // Add other properties as needed based on your usage
}

declare global {
  interface Window {
    puter: PuterSDK;
  }
}

export {};
