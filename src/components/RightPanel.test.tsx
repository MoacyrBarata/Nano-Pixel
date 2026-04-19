import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { RightPanel } from './RightPanel';
import React from 'react';

describe('RightPanel Component', () => {
  const palette = {
    shadow: "#000000",
    midtone: "#888888",
    highlight: "#ffffff",
    accent: "#ff0000",
  };
  const onPaletteChange = vi.fn();

  it('renders all 4 palette color labels', () => {
    render(<RightPanel palette={palette} onPaletteChange={onPaletteChange} />);
    expect(screen.getByText(/shadow/i)).toBeInTheDocument();
    expect(screen.getByText(/midtone/i)).toBeInTheDocument();
    expect(screen.getByText(/highlight/i)).toBeInTheDocument();
    expect(screen.getByText(/accent/i)).toBeInTheDocument();
  });

  it('calls onPaletteChange when a color is picked', () => {
    render(<RightPanel palette={palette} onPaletteChange={onPaletteChange} />);
    // There are 4 inputs, let's target the one with value #000000
    const colorInputs = screen.getAllByDisplayValue("#000000");
    fireEvent.change(colorInputs[0], { target: { value: '#111111' } });
    expect(onPaletteChange).toHaveBeenCalled();
  });

  it('renders the layers section', () => {
    render(<RightPanel palette={palette} onPaletteChange={onPaletteChange} />);
    expect(screen.getByText(/Sprite_Layer/i)).toBeInTheDocument();
  });
});
