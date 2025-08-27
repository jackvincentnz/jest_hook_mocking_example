import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Counter } from './Counter';
import * as useCounter from './useCounter';

describe('Counter', () => {
  it('should display the count and call the increment function', () => {
    const incrementMock = jest.fn();
    jest.spyOn(useCounter, 'useCounter').mockReturnValue({
      count: 5,
      increment: incrementMock,
    });

    render(<Counter />);

    expect(screen.getByText('Count: 5')).toBeInTheDocument();

    const incrementButton = screen.getByText('Increment');
    fireEvent.click(incrementButton);

    expect(incrementMock).toHaveBeenCalledTimes(1);
  });
});
