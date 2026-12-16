/* ======================================================================== *
 * Copyright 2026 HCL America Inc.                                          *
 * Licensed under the Apache License, Version 2.0 (the "License");          *
 * you may not use this file except in compliance with the License.         *
 * You may obtain a copy of the License at                                  *
 *                                                                          *
 * http://www.apache.org/licenses/LICENSE-2.0                               *
 *                                                                          *
 * Unless required by applicable law or agreed to in writing, software      *
 * distributed under the License is distributed on an "AS IS" BASIS,        *
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. *
 * See the License for the specific language governing permissions and      *
 * limitations under the License.                                           *
 * ======================================================================== */

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../axe';
import { Autocomplete, AutocompleteItem, AutocompleteSize } from '../../../components/Autocomplete';

const items = ['Berlin', 'Boston', 'Paris'];

describe('Autocomplete', () => {
  it('renders a combobox named by its label, with the Figma defaults', () => {
    const { container } = render(<Autocomplete label="City" placeholder="Start typing" items={items} />);
    const input = screen.getByRole('combobox', { name: 'City' });
    expect(input).toHaveAttribute('placeholder', 'Start typing');
    expect(input).toHaveValue('');
    const root = container.querySelector('.autocompleteRoot') as HTMLElement;
    expect(root).toHaveAttribute('part', 'root');
    expect(root).toHaveAttribute('data-size', AutocompleteSize.Medium);
    expect(root).not.toHaveAttribute('data-inverse');
    expect(root).not.toHaveAttribute('data-read-only');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('works without a ThemeProvider', () => {
    render(<Autocomplete label="City" items={items} />);
    expect(screen.getByRole('combobox', { name: 'City' })).toBeInTheDocument();
  });

  it.each(Object.values(AutocompleteSize))('reflects the %s size', (size) => {
    const { container } = render(<Autocomplete label="City" size={size} items={items} />);
    expect(container.querySelector('.autocompleteRoot')).toHaveAttribute('data-size', size);
  });

  it('reflects the inverse variant', () => {
    const { container } = render(<Autocomplete label="City" inverse items={items} />);
    expect(container.querySelector('.autocompleteRoot')).toHaveAttribute('data-inverse');
  });

  describe('suggestions', () => {
    it('filters the list while the user types', async () => {
      const user = userEvent.setup();
      render(<Autocomplete label="City" items={items} />);
      await user.type(screen.getByRole('combobox'), 'B');
      const options = await screen.findAllByRole('option');
      expect(options.map((option) => option.textContent)).toEqual(['Berlin', 'Boston']);
    });

    it('fills the input with the picked suggestion and reports the text', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Autocomplete label="City" items={items} onValueChange={onValueChange} />);
      await user.type(screen.getByRole('combobox'), 'B');
      await user.click(await screen.findByRole('option', { name: 'Boston' }));
      expect(screen.getByRole('combobox')).toHaveValue('Boston');
      expect(onValueChange).toHaveBeenLastCalledWith('Boston', expect.anything());
    });

    it('keeps text that matches no suggestion', async () => {
      const user = userEvent.setup();
      render(<Autocomplete label="City" items={items} />);
      await user.type(screen.getByRole('combobox'), 'Zurich');
      expect(screen.getByRole('combobox')).toHaveValue('Zurich');
    });

    it('picks a suggestion with the keyboard', async () => {
      const user = userEvent.setup();
      render(<Autocomplete label="City" items={items} />);
      await user.type(screen.getByRole('combobox'), 'B');
      await screen.findAllByRole('option');
      await user.keyboard('{ArrowDown}{Enter}');
      await waitFor(() => expect(screen.getByRole('combobox')).toHaveValue('Berlin'));
    });

    it('starts open with defaultOpen and reports open changes', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(<Autocomplete label="City" items={items} defaultOpen onOpenChange={onOpenChange} />);
      expect(await screen.findByRole('listbox')).toBeInTheDocument();
      expect(screen.getAllByRole('option')).toHaveLength(3);
      await user.keyboard('{Escape}');
      expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything());
    });

    it('sizes the popup like the field', async () => {
      render(<Autocomplete label="City" size={AutocompleteSize.Small} items={items} defaultOpen />);
      expect((await screen.findByRole('listbox')).closest('.autocompletePopup')).toHaveAttribute(
        'data-size',
        AutocompleteSize.Small,
      );
    });

    it('renders a custom menu in place of the items', async () => {
      render(
        <Autocomplete
          label="City"
          defaultOpen
          menu={
            <>
              <AutocompleteItem value="Berlin" showDescription description="Germany">
                Berlin
              </AutocompleteItem>
              <AutocompleteItem value="Paris" disabled>
                Paris
              </AutocompleteItem>
            </>
          }
        />,
      );
      expect(await screen.findByRole('option', { name: /Berlin/ })).toHaveTextContent('Germany');
      expect(screen.getByRole('option', { name: 'Paris' })).toHaveAttribute('aria-disabled', 'true');
    });

    it('passes a class name to the suggestion row, and ignores a class name function', async () => {
      render(
        <Autocomplete
          label="City"
          defaultOpen
          menu={
            <>
              <AutocompleteItem value="Berlin" className="custom">
                Berlin
              </AutocompleteItem>
              <AutocompleteItem value="Paris" className={() => 'from-function'}>
                Paris
              </AutocompleteItem>
            </>
          }
        />,
      );
      expect(await screen.findByRole('option', { name: 'Berlin' })).toHaveClass('custom');
      expect(screen.getByRole('option', { name: 'Paris' })).not.toHaveClass('from-function');
    });

    it('does not pick a disabled suggestion', async () => {
      const user = userEvent.setup();
      render(
        <Autocomplete
          label="City"
          defaultOpen
          menu={
            <AutocompleteItem value="Paris" disabled>
              Paris
            </AutocompleteItem>
          }
        />,
      );
      await user.click(await screen.findByRole('option', { name: 'Paris' }));
      expect(screen.getByRole('combobox')).toHaveValue('');
    });
  });

  describe('value', () => {
    it('shows a default value', () => {
      render(<Autocomplete label="City" items={items} defaultValue="Paris" />);
      expect(screen.getByRole('combobox')).toHaveValue('Paris');
    });

    it('does not change a controlled value until the parent updates it', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Autocomplete label="City" items={items} value="Paris" onValueChange={onValueChange} />);
      await user.type(screen.getByRole('combobox'), 'x');
      expect(onValueChange).toHaveBeenCalled();
      expect(screen.getByRole('combobox')).toHaveValue('Paris');
    });
  });

  describe('clear button', () => {
    it('shows only while the field has text', async () => {
      const user = userEvent.setup();
      render(<Autocomplete label="City" items={items} />);
      expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
      await user.type(screen.getByRole('combobox'), 'B');
      // The open popup hides the rest of the page from assistive technology, so a role query cannot see it.
      expect(await screen.findByLabelText('Clear')).toBeInTheDocument();
    });

    it('clears the text', async () => {
      const user = userEvent.setup();
      render(<Autocomplete label="City" items={items} defaultValue="Paris" />);
      await user.click(screen.getByRole('button', { name: 'Clear' }));
      expect(screen.getByRole('combobox')).toHaveValue('');
    });

    it('uses clearLabel as its name', () => {
      render(<Autocomplete label="City" items={items} defaultValue="Paris" clearLabel="Löschen" />);
      expect(screen.getByRole('button', { name: 'Löschen' })).toBeInTheDocument();
    });

    it('is not shown while disabled or read only', () => {
      const { rerender } = render(<Autocomplete label="City" items={items} defaultValue="Paris" disabled />);
      expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
      rerender(<Autocomplete label="City" items={items} defaultValue="Paris" readOnly />);
      expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
    });
  });

  describe('trigger button', () => {
    it('is hidden by default and shown with showTrigger', () => {
      const { rerender } = render(<Autocomplete label="City" items={items} />);
      expect(screen.queryByRole('button', { name: 'Show suggestions' })).not.toBeInTheDocument();
      rerender(<Autocomplete label="City" items={items} showTrigger />);
      expect(screen.getByRole('button', { name: 'Show suggestions' })).toBeInTheDocument();
    });

    it('opens the suggestions', async () => {
      const user = userEvent.setup();
      render(<Autocomplete label="City" items={items} showTrigger />);
      await user.click(screen.getByRole('button', { name: 'Show suggestions' }));
      expect(await screen.findByRole('listbox')).toBeInTheDocument();
    });

    it('uses triggerLabel as its name', () => {
      render(<Autocomplete label="City" items={items} showTrigger triggerLabel="Vorschläge" />);
      expect(screen.getByRole('button', { name: 'Vorschläge' })).toBeInTheDocument();
    });

    it('is not shown while read only', () => {
      render(<Autocomplete label="City" items={items} showTrigger readOnly />);
      expect(screen.queryByRole('button', { name: 'Show suggestions' })).not.toBeInTheDocument();
    });
  });

  describe('search button', () => {
    it('is hidden by default and shown with showSearchButton', () => {
      const { rerender } = render(<Autocomplete label="City" items={items} />);
      expect(screen.queryByRole('button', { name: 'Search' })).not.toBeInTheDocument();
      rerender(<Autocomplete label="City" items={items} showSearchButton />);
      expect(screen.getByRole('button', { name: 'Search' })).toHaveAttribute('type', 'submit');
    });

    it('submits the form', async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
      render(
        <form onSubmit={onSubmit}>
          <Autocomplete label="City" items={items} showSearchButton />
        </form>,
      );
      await user.click(screen.getByRole('button', { name: 'Search' }));
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    it('uses searchLabel as its name', () => {
      render(<Autocomplete label="City" items={items} showSearchButton searchLabel="Suchen" />);
      expect(screen.getByRole('button', { name: 'Suchen' })).toBeInTheDocument();
    });

    it('is not shown while read only', () => {
      render(<Autocomplete label="City" items={items} showSearchButton readOnly />);
      expect(screen.queryByRole('button', { name: 'Search' })).not.toBeInTheDocument();
    });
  });

  describe('start adornment', () => {
    it('shows only while showStartAdornment is on', () => {
      const { rerender } = render(
        <Autocomplete label="City" items={items} startAdornment={<span data-testid="adornment" />} />,
      );
      expect(screen.queryByTestId('adornment')).not.toBeInTheDocument();
      rerender(
        <Autocomplete
          label="City"
          items={items}
          showStartAdornment
          startAdornment={<span data-testid="adornment" />}
        />,
      );
      expect(screen.getByTestId('adornment')).toBeInTheDocument();
    });
  });

  describe('label', () => {
    it('shows an asterisk and marks the input required with required', () => {
      render(<Autocomplete label="City" items={items} required />);
      expect(screen.getByRole('combobox')).toBeRequired();
      expect(screen.getByText('*')).toBeInTheDocument();
    });

    it('hides the label with showLabel off, and the input takes aria-label', () => {
      render(<Autocomplete label="City" showLabel={false} aria-label="Search cities" items={items} />);
      expect(screen.queryByText('City')).not.toBeInTheDocument();
      expect(screen.getByRole('combobox', { name: 'Search cities' })).toBeInTheDocument();
    });
  });

  describe('helper text and error message', () => {
    it('describes the input with the helper text', () => {
      render(<Autocomplete label="City" items={items} helperText="Pick a city." />);
      expect(screen.getByRole('combobox')).toHaveAccessibleDescription('Pick a city.');
    });

    it('hides the helper text while showHelperText is off', () => {
      render(<Autocomplete label="City" items={items} helperText="Pick a city." showHelperText={false} />);
      expect(screen.queryByText('Pick a city.')).not.toBeInTheDocument();
    });

    it('marks the input invalid and shows the error message and icon', () => {
      const { container } = render(<Autocomplete label="City" items={items} invalid errorMessage="Required." />);
      expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true');
      expect(screen.getByText('Required.')).toBeInTheDocument();
      expect(container.querySelector('.autocompleteErrorIcon svg')).toBeInTheDocument();
    });

    it('shows the error message only while invalid, and while showErrorMessage is on', () => {
      const { rerender } = render(<Autocomplete label="City" items={items} errorMessage="Required." />);
      expect(screen.queryByText('Required.')).not.toBeInTheDocument();
      rerender(<Autocomplete label="City" items={items} invalid errorMessage="Required." showErrorMessage={false} />);
      expect(screen.queryByText('Required.')).not.toBeInTheDocument();
    });
  });

  describe('disabled and read only', () => {
    it('disables the input', () => {
      const { container } = render(<Autocomplete label="City" items={items} disabled />);
      expect(screen.getByRole('combobox')).toBeDisabled();
      expect(container.querySelector('.autocompleteRoot')).toHaveAttribute('data-disabled');
    });

    it('does not open while disabled', async () => {
      const user = userEvent.setup();
      render(<Autocomplete label="City" items={items} disabled />);
      await user.click(screen.getByRole('combobox'));
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('makes the input read only and does not let the user change it', async () => {
      const user = userEvent.setup();
      const { container } = render(<Autocomplete label="City" items={items} readOnly defaultValue="Paris" />);
      expect(screen.getByRole('combobox')).toHaveAttribute('readonly');
      expect(container.querySelector('.autocompleteRoot')).toHaveAttribute('data-read-only');
      await user.type(screen.getByRole('combobox'), 'x');
      expect(screen.getByRole('combobox')).toHaveValue('Paris');
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('never opens the list while read only, not even with openOnInputClick or the arrow keys', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(
        <Autocomplete label="City" items={items} openOnInputClick readOnly defaultValue="Paris" onOpenChange={onOpenChange} />,
      );
      await user.click(screen.getByRole('combobox'));
      await user.keyboard('{ArrowDown}');
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('is not focused by a press, so it shows no interaction state, but keyboard focus still reaches it', async () => {
      const user = userEvent.setup();
      render(<Autocomplete label="City" items={items} readOnly defaultValue="Paris" />);
      const input = screen.getByRole('combobox');
      await user.click(input);
      expect(input).not.toHaveFocus();
      await user.tab();
      expect(input).toHaveFocus();
    });

    it('still opens the list on a press while editable, so the read-only rule does not leak', async () => {
      const user = userEvent.setup();
      render(<Autocomplete label="City" items={items} openOnInputClick defaultValue="Paris" />);
      await user.click(screen.getByRole('combobox'));
      expect(await screen.findByRole('listbox')).toBeInTheDocument();
    });
  });

  it('merges a custom className and style and forwards other attributes', () => {
    const { container } = render(
      <Autocomplete label="City" items={items} className="custom" style={{ color: 'red' }} name="city" />,
    );
    const root = container.querySelector('.autocompleteRoot') as HTMLElement;
    expect(root).toHaveClass('autocompleteRoot', 'custom');
    expect(root.style.color).toBe('red');
    expect(container.querySelector('input[name="city"]')).toBeInTheDocument();
  });

  it('is reachable with the keyboard', async () => {
    const user = userEvent.setup();
    render(<Autocomplete label="City" items={items} />);
    await user.tab();
    expect(screen.getByRole('combobox')).toHaveFocus();
  });

  describe('accessibility', () => {
    it.each([
      ['default', {}],
      ['filled', { defaultValue: 'Paris' }],
      ['invalid', { invalid: true, errorMessage: 'Required.' }],
      ['disabled', { disabled: true }],
      ['read only', { readOnly: true, defaultValue: 'Paris' }],
      ['with buttons', { showTrigger: true, showSearchButton: true, defaultValue: 'Paris' }],
      ['inverse', { inverse: true }],
      ['small', { size: AutocompleteSize.Small }],
      ['open', { defaultOpen: true }],
    ])('has no accessibility violations (%s)', async (_name, props) => {
      const { container } = render(<Autocomplete label="City" helperText="Pick a city." items={items} {...props} />);
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
