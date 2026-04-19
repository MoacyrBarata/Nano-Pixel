import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { SpriteEditor } from './SpriteEditor';
import React from 'react';

describe('SpriteEditor Component', () => {
  it('renders all 6 initial frames in timeline', () => {
    render(<SpriteEditor />);
    expect(screen.getByText('F1')).toBeInTheDocument();
    expect(screen.getByText('F2')).toBeInTheDocument();
    expect(screen.getByText('F3')).toBeInTheDocument();
    expect(screen.getByText('F4')).toBeInTheDocument();
    expect(screen.getByText('F5')).toBeInTheDocument();
    expect(screen.getByText('F6')).toBeInTheDocument();
  });

  it('changes active frame on click', () => {
    render(<SpriteEditor />);
    const frame2 = screen.getByText('F2').closest('button');
    if (!frame2) throw new Error('Frame button not found');
    fireEvent.click(frame2);
    // Active frame should have specific active classes
    expect(frame2).toHaveClass('bg-surface-high');
  });

  it('renders layers panel with expected initial layers', () => {
    render(<SpriteEditor />);
    expect(screen.getByText(/Base_Armor/i)).toBeInTheDocument();
    expect(screen.getByText(/Glow_FX/i)).toBeInTheDocument();
    expect(screen.getByText(/Shadow_Map/i)).toBeInTheDocument();
  });
  
  it('renders the preview section', () => {
    render(<SpriteEditor />);
    expect(screen.getByText(/Real-time Preview/i)).toBeInTheDocument();
  });
});
