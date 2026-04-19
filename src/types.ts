export interface Palette {
  shadow: string;
  midtone: string;
  highlight: string;
  accent: string;
}

export interface GenerationRequest {
  prompt: string;
  palette: Palette;
  resolution: number; // e.g., 64 for 64x64
}

export interface GenerationResponse {
  imageB64: string;
}

export interface APIErrorResponse {
  error: string;
  retryAfter?: number;
}
