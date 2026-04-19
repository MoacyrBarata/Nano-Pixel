import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MainCanvas } from './MainCanvas';
import React from 'react';

describe('MainCanvas Component', () => {
  it('renders placeholder when no image is provided', () => {
    render(<MainCanvas image={null} isGenerating={false} />);
    expect(screen.getByText(/Ready for Nano Banana Input/i)).toBeInTheDocument();
  });

  it('renders loader when generating', () => {
    render(<MainCanvas image={null} isGenerating={true} />);
    expect(screen.getByText(/Computing Pixels/i)).toBeInTheDocument();
  });

  it('renders image when provided', () => {
    const fakeImage = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
    render(<MainCanvas image={fakeImage} isGenerating={false} />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', fakeImage);
  });
  
  it('shows image controls when image is present and not generating', () => {
    const fakeImage = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
    render(<MainCanvas image={fakeImage} isGenerating={false} />);
    expect(screen.getByText(/64 x 64 PX/i)).toBeInTheDocument();
  });
});
