import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Sidebar } from './Sidebar';
import React from 'react';

describe('Sidebar Component', () => {
  it('renders the application title', () => {
    render(<Sidebar onNavigate={() => {}} currentView="canvas" />);
    expect(screen.getByText('Nano Pixel')).toBeInTheDocument();
  });

  it('calls onNavigate when a nav button is clicked', () => {
    const onNavigate = vi.fn();
    render(<Sidebar onNavigate={onNavigate} currentView="canvas" />);
    
    // Find settings button
    const settingsButton = screen.getByText('Settings').closest('button');
    if (settingsButton) {
      fireEvent.click(settingsButton);
    }
    
    expect(onNavigate).toHaveBeenCalledWith('settings');
  });

  it('highlights the active item', () => {
    render(<Sidebar onNavigate={() => {}} currentView="settings" />);
    
    const settingsButton = screen.getByText('Settings').closest('button');
    expect(settingsButton).toHaveClass('from-primary');
  });
});
