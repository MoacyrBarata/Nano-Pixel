import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { PromptBar } from './PromptBar';
import React from 'react';

describe('PromptBar Component', () => {
  const defaultProps = {
    value: '',
    onChange: vi.fn(),
    onGenerate: vi.fn(),
    isGenerating: false,
    cooldown: 0,
    error: null,
  };

  it('renders input with placeholder', () => {
    render(<PromptBar {...defaultProps} />);
    expect(screen.getByPlaceholderText(/A cyber-knight/i)).toBeInTheDocument();
  });

  it('calls onChange when typing', () => {
    render(<PromptBar {...defaultProps} />);
    const input = screen.getByPlaceholderText(/A cyber-knight/i);
    fireEvent.change(input, { target: { value: 'new prompt' } });
    expect(defaultProps.onChange).toHaveBeenCalledWith('new prompt');
  });

  it('calls onGenerate when button is clicked', () => {
    render(<PromptBar {...defaultProps} />);
    const button = screen.getByRole('button', { name: /GENERATE/i });
    fireEvent.click(button);
    expect(defaultProps.onGenerate).toHaveBeenCalled();
  });

  it('is disabled during generation', () => {
    render(<PromptBar {...defaultProps} isGenerating={true} />);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('shows cooldown text and is disabled during cooldown', () => {
    render(<PromptBar {...defaultProps} cooldown={5} />);
    expect(screen.getByText(/COOLDOWN 5s/i)).toBeInTheDocument();
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('displays error message when provided', () => {
    render(<PromptBar {...defaultProps} error="API limit reached" />);
    expect(screen.getByText(/API limit reached/i)).toBeInTheDocument();
  });
});
