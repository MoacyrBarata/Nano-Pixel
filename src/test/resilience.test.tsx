import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from '../App';
import React from 'react';

// Mock the Gemini API using a class to support 'new' keyword and match App.tsx usage
vi.mock('@google/genai', () => {
  return {
    GoogleGenAI: class {
      models: any;
      constructor() {
        this.models = {
          generateContent: async () => {
            await new Promise(resolve => setTimeout(resolve, 50));
            return {
              candidates: [
                {
                  content: {
                    parts: [
                      {
                        inlineData: {
                          data: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='
                        }
                      }
                    ]
                  }
                }
              ]
            };
          }
        };
      }
      getGenerativeModel() {
        return {
          generateContent: async () => {
            return { response: { text: () => '...' } };
          }
        };
      }
    }
  };
});

describe('System Resilience E2E (Simulated)', () => {
  it('handles API latency with generation state', async () => {
    // We mock the timers to handle the 3s cooldown if needed, 
    // but here we just wait enough time or use higher timeout.
    render(<App />);
    
    // Find Generate button
    const generateBtn = screen.getByRole('button', { name: /^GENERATE$/i });
    fireEvent.click(generateBtn);
    
    // Button should become disabled during generation and cooldown
    expect(generateBtn).toBeDisabled();
    
    // Wait for completion (generation + cooldown > 3s)
    // We increase timeout to 5000ms to cover the 3s cooldown
    await waitFor(() => {
      expect(generateBtn).not.toBeDisabled();
    }, { timeout: 5000 });
  });

  it('stays responsive even during cooldown', async () => {
    render(<App />);
    
    const generateBtn = screen.getByRole('button', { name: /^GENERATE$/i });
    fireEvent.click(generateBtn);
    
    // Button should be disabled right after click due to cooldown/generation
    expect(generateBtn).toBeDisabled();
    
    // Navigation should still work (settings button is in Sidebar)
    const settingsBtn = screen.getByText(/Settings/i);
    fireEvent.click(settingsBtn);
    
    // Check we are on settings page by looking for the header
    expect(await screen.findByText(/Export & Skills/i)).toBeInTheDocument();
  });
});
