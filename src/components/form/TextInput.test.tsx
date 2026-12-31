import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import TextInput from './TextInput';

it('제목의 최대 길이를 지켜 입력값을 전달한다', async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(<TextInput onChange={onChange} maxLength={3} delay={10} />);

  const input = screen.getByRole('textbox');
  await user.type(input, 'abcd');

  expect(input).toHaveValue('abc');
  await waitFor(() => expect(onChange).toHaveBeenLastCalledWith('abc'));
});
