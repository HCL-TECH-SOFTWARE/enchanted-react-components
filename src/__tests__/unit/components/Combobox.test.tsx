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

import { useState } from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../axe';
import { Combobox, ComboboxSize } from '../../../components/Combobox';
import type { ComboboxOption } from '../../../components/Combobox';
import { ShadowRootType, ThemeMode, ThemeProvider } from '../../../theme';

const options: ComboboxOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
];

describe('Combobox', () => {
  it('renders a combobox named by its label, with the Figma defaults', () => {
    const { container } = render(<Combobox label="Fruit" options={options} />);
    const input = screen.getByRole('combobox', { name: 'Fruit' });
    expect(input.tagName).toBe('INPUT');
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute('part', 'root');
    expect(root).toHaveAttribute('data-size', ComboboxSize.Medium);
    expect(root).not.toHaveAttribute('data-multiple');
    expect(root).not.toHaveAttribute('data-inverse');
    expect(root).not.toHaveAttribute('data-read-only');
    expect(input).not.toBeRequired();
    expect(input).not.toHaveAttribute('aria-invalid');
  });

  it.each(Object.values(ComboboxSize))('reflects the %s size, on the field and its list', async (size) => {
    const { container } = render(<Combobox label="Fruit" options={options} size={size} defaultOpen />);
    expect(container.firstElementChild).toHaveAttribute('data-size', size);
    expect(await screen.findByRole('listbox')).toBeInTheDocument();
    expect(document.querySelector('.comboboxPositioner')).toHaveAttribute('data-size', size);
  });

  it('marks inverse, read-only and multiple fields for styling', () => {
    const { container } = render(<Combobox label="A" options={options} inverse readOnly multiple />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute('data-inverse');
    expect(root).toHaveAttribute('data-read-only');
    expect(root).toHaveAttribute('data-multiple');
  });

  it('shows the required asterisk as decoration and marks the input required', () => {
    render(<Combobox label="Fruit" options={options} required />);
    expect(screen.getByRole('combobox', { name: /Fruit/ })).toBeRequired();
    expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders the label through FormLabel, with its own part name and extra options', () => {
    const { container } = render(
      <Combobox
        label="Fruit"
        options={options}
        invalid
        disabled
        inverse
        labelProps={{ showHelpIcon: true, helperText: 'Pick one' }}
      />,
    );
    const label = container.querySelector('.formLabelRoot') as HTMLElement;
    expect(label).toHaveAttribute('part', 'label');
    expect(label).toHaveAttribute('data-invalid');
    expect(label).toHaveAttribute('data-disabled');
    expect(label).toHaveAttribute('data-inverse');
    expect(container.querySelector('.formLabelHelpIcon')).toBeInTheDocument();
    expect(screen.getByText('Pick one')).toBeInTheDocument();
  });

  it('hides the label with showLabel and keeps an aria-label usable', () => {
    render(<Combobox label="Fruit" options={options} showLabel={false} aria-label="Favourite fruit" />);
    expect(screen.queryByText('Fruit')).not.toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Favourite fruit' })).toBeInTheDocument();
  });

  it('describes the input with the helper text, and hides it with showHelperText', () => {
    const { rerender } = render(<Combobox label="Fruit" options={options} helperText="Pick your favourite" />);
    expect(screen.getByRole('combobox')).toHaveAccessibleDescription('Pick your favourite');

    rerender(<Combobox label="Fruit" options={options} helperText="Pick your favourite" showHelperText={false} />);
    expect(screen.queryByText('Pick your favourite')).not.toBeInTheDocument();
  });

  it('shows the error message and aria-invalid only while invalid', () => {
    const { rerender } = render(<Combobox label="Fruit" options={options} errorMessage="Required" />);
    expect(screen.queryByText('Required')).not.toBeInTheDocument();
    expect(screen.getByRole('combobox')).not.toHaveAttribute('aria-invalid');

    rerender(<Combobox label="Fruit" options={options} invalid errorMessage="Required" />);
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Required')).toBeInTheDocument();

    rerender(<Combobox label="Fruit" options={options} invalid errorMessage="Required" showErrorMessage={false} />);
    expect(screen.queryByText('Required')).not.toBeInTheDocument();
  });

  it('shows the warning icon in the field, or in the label when multiple', () => {
    const { container, rerender } = render(<Combobox label="Fruit" options={options} invalid />);
    expect(container.querySelector('.comboboxErrorIcon svg')).toBeInTheDocument();
    expect(container.querySelector('.formLabelErrorIcon')).not.toBeInTheDocument();

    rerender(<Combobox label="Fruit" options={options} invalid multiple />);
    expect(container.querySelector('.comboboxErrorIcon')).not.toBeInTheDocument();
    expect(container.querySelector('.formLabelErrorIcon')).toBeInTheDocument();
  });

  it('shows the start adornment only when set, and hides it with showStartAdornment', () => {
    const { container, rerender } = render(<Combobox label="Fruit" options={options} />);
    expect(container.querySelector('.comboboxStartAdornment')).not.toBeInTheDocument();

    rerender(<Combobox label="Fruit" options={options} startAdornment={<svg data-testid="icon" />} />);
    expect(screen.getByTestId('icon')).toBeInTheDocument();

    rerender(
      <Combobox
        label="Fruit"
        options={options}
        startAdornment={<svg data-testid="icon" />}
        showStartAdornment={false}
      />,
    );
    expect(screen.queryByTestId('icon')).not.toBeInTheDocument();
  });

  it('opens the list from the caret button, with a labelled button and every option', async () => {
    const user = userEvent.setup();
    render(<Combobox label="Fruit" options={options} triggerLabel="Show fruit" />);
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Show fruit' }));
    const list = await screen.findByRole('listbox');
    expect(
      within(list)
        .getAllByRole('option')
        .map((option) => option.textContent),
    ).toEqual(['Apple', 'Banana', 'Cherry']);
  });

  it('hides the caret with showTrigger, and always while read only', () => {
    const { rerender } = render(<Combobox label="Fruit" options={options} showTrigger={false} />);
    expect(screen.queryByRole('button', { name: 'Open options' })).not.toBeInTheDocument();

    rerender(<Combobox label="Fruit" options={options} readOnly />);
    expect(screen.queryByRole('button', { name: 'Open options' })).not.toBeInTheDocument();
  });

  it('filters the list by what the user types and discards nothing-matching text', async () => {
    const user = userEvent.setup();
    render(<Combobox label="Fruit" options={options} />);

    await user.type(screen.getByRole('combobox'), 'an');
    const list = await screen.findByRole('listbox');
    expect(
      within(list)
        .getAllByRole('option')
        .map((option) => option.textContent),
    ).toEqual(['Banana']);
  });

  it('chooses an option, shows its label, and reports its value', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Combobox label="Fruit" options={options} onValueChange={onValueChange} />);

    await user.click(screen.getByRole('button', { name: 'Open options' }));
    await user.click(await screen.findByRole('option', { name: 'Cherry' }));

    expect(onValueChange).toHaveBeenCalledWith('cherry');
    expect(screen.getByRole('combobox')).toHaveValue('Cherry');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('starts with defaultValue and clears it with the clear button', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Combobox
        label="Fruit"
        options={options}
        defaultValue="banana"
        onValueChange={onValueChange}
        clearLabel="Reset"
      />,
    );
    expect(screen.getByRole('combobox')).toHaveValue('Banana');

    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(onValueChange).toHaveBeenCalledWith(null);
    expect(screen.getByRole('combobox')).toHaveValue('');
    expect(screen.queryByRole('button', { name: 'Reset' })).not.toBeInTheDocument();
  });

  it('follows a controlled value, and only changes it through the parent', async () => {
    const user = userEvent.setup();
    const Controlled = () => {
      const [value, setValue] = useState<string | null>('apple');
      return (
        <>
          <Combobox label="Fruit" options={options} value={value} onValueChange={setValue} />
          <output>{value ?? 'none'}</output>
        </>
      );
    };
    render(<Controlled />);
    expect(screen.getByRole('combobox')).toHaveValue('Apple');

    await user.click(screen.getByRole('button', { name: 'Open options' }));
    await user.click(await screen.findByRole('option', { name: 'Banana' }));
    expect(screen.getByRole('status')).toHaveTextContent('banana');
    expect(screen.getByRole('combobox')).toHaveValue('Banana');
  });

  it('hides the clear button of a single choice when showClearIcon is off', () => {
    render(<Combobox label="Fruit" options={options} defaultValue="apple" showClearIcon={false} />);
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
  });

  it('does not offer the clear button when empty, read only or disabled', () => {
    const { rerender } = render(<Combobox label="Fruit" options={options} />);
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();

    rerender(<Combobox label="Fruit" options={options} defaultValue="apple" readOnly />);
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();

    rerender(<Combobox label="Fruit" options={options} defaultValue="apple" disabled />);
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
  });

  it('cannot choose a disabled option', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Combobox
        label="Fruit"
        options={[{ value: 'apple', label: 'Apple', disabled: true }, ...options.slice(1)]}
        onValueChange={onValueChange}
        defaultOpen
      />,
    );
    const option = await screen.findByRole('option', { name: 'Apple' });
    expect(option).toHaveAttribute('aria-disabled', 'true');
    await user.click(option);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('shows a check mark column only with showItemIndicator, and marks the chosen option', async () => {
    const { rerender } = render(<Combobox label="Fruit" options={options} defaultValue="banana" defaultOpen />);
    expect(await screen.findByRole('option', { name: 'Banana' })).toHaveAttribute('aria-selected', 'true');
    expect(document.querySelector('.listItemIndicator')).not.toBeInTheDocument();

    rerender(<Combobox label="Fruit" options={options} defaultValue="banana" defaultOpen showItemIndicator />);
    // The rows are ListItems: every row reserves the check mark column, and the mark shows on the chosen
    // (`data-selected`) row only.
    expect(document.querySelectorAll('.listItemIndicator')).toHaveLength(3);
    expect(document.querySelectorAll('.listItem[data-selected]')).toHaveLength(1);
    expect(screen.getByRole('option', { name: 'Banana' })).toHaveAttribute('data-selected');
  });

  it('supports controlling the list with open and onOpenChange', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Combobox label="Fruit" options={options} onOpenChange={onOpenChange} />);

    await user.click(screen.getByRole('button', { name: 'Open options' }));
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(true));

    render(<Combobox label="Other" options={options} open />);
    expect(await screen.findAllByRole('listbox')).not.toHaveLength(0);
  });

  it('reports typed text through onInputValueChange', async () => {
    const user = userEvent.setup();
    const onInputValueChange = vi.fn();
    render(<Combobox label="Fruit" options={options} onInputValueChange={onInputValueChange} />);
    await user.type(screen.getByRole('combobox'), 'b');
    expect(onInputValueChange).toHaveBeenCalledWith('b');
  });

  it('submits the chosen value in a form', () => {
    const { container } = render(
      <form>
        <Combobox label="Fruit" options={options} name="fruit" defaultValue="banana" />
      </form>,
    );
    expect(new FormData(container.querySelector('form') as HTMLFormElement).get('fruit')).toBe('banana');
  });

  it('blocks interaction while disabled', () => {
    render(<Combobox label="Fruit" options={options} disabled />);
    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  it('leaves no error-icon slot while valid, so the clear button and caret sit one gap apart (Figma)', () => {
    const { container } = render(<Combobox label="Fruit" options={options} defaultValue="apple" />);
    expect(container.querySelector('.comboboxErrorIcon')).not.toBeInTheDocument();
  });

  it('shows no warning icon in a read-only invalid field, only the error message (Figma)', () => {
    const { container } = render(
      <Combobox label="Fruit" options={options} defaultValue="apple" readOnly invalid errorMessage="Required" />,
    );
    expect(container.querySelector('.comboboxErrorIcon')).not.toBeInTheDocument();
    expect(screen.getByText('Required')).toBeInTheDocument();
  });

  it('never opens the list while read only, by click or keyboard', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Combobox label="Fruit" options={options} defaultValue="apple" readOnly onOpenChange={onOpenChange} />);
    const input = screen.getByRole('combobox', { name: 'Fruit' });

    await user.click(input);
    await user.keyboard('{ArrowDown}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(onOpenChange).not.toHaveBeenCalledWith(true);
  });

  it('does not focus a read-only field on a press beside its text', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Combobox label="Fruits" options={options} multiple defaultValue={['apple']} readOnly />,
    );
    await user.click(container.querySelector('.comboboxInputGroup') as HTMLElement);
    expect(screen.getByRole('combobox', { name: 'Fruits' })).not.toHaveFocus();
  });

  it('closes the list when Tab moves focus away', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Combobox label="Fruit" options={options} onOpenChange={onOpenChange} />);

    await user.click(screen.getByRole('combobox', { name: 'Fruit' }));
    expect(await screen.findByRole('listbox')).toBeInTheDocument();

    await user.tab();
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('flags keyboard highlighting on the list, so rows show the focus stroke instead of the hover fill', async () => {
    const user = userEvent.setup();
    render(<Combobox label="Fruit" options={options} />);

    await user.click(screen.getByRole('combobox', { name: 'Fruit' }));
    await screen.findByRole('listbox');
    const popup = document.querySelector('.comboboxPopup') as HTMLElement;
    expect(popup).not.toHaveAttribute('data-keyboard-highlight');

    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(popup).toHaveAttribute('data-keyboard-highlight'));

    await user.hover(screen.getByRole('option', { name: 'Cherry' }));
    await waitFor(() => expect(popup).not.toHaveAttribute('data-keyboard-highlight'));
  });

  it('clears the error once the value meets the rule the parent checks', async () => {
    const user = userEvent.setup();
    const AtLeastOne = () => {
      const [value, setValue] = useState<string[]>([]);
      return (
        <Combobox
          label="Fruits"
          options={options}
          multiple
          value={value}
          onValueChange={setValue}
          invalid={value.length === 0}
          errorMessage="Choose at least one"
        />
      );
    };
    render(<AtLeastOne />);
    const input = screen.getByRole('combobox', { name: 'Fruits' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Choose at least one')).toBeInTheDocument();

    await user.click(input);
    await user.click(await screen.findByRole('option', { name: 'Apple' }));
    await waitFor(() => expect(input).not.toHaveAttribute('aria-invalid'));
    expect(screen.queryByText('Choose at least one')).not.toBeInTheDocument();
  });

  describe('multiple', () => {
    it('sizes the text box beside chips to its typed text, so it only wraps when the text no longer fits', async () => {
      const user = userEvent.setup();
      const { unmount } = render(<Combobox label="Fruits" options={options} multiple />);
      // Nothing chosen: the box fills the row and shows the placeholder, so no size is set.
      expect(screen.getByRole('combobox', { name: 'Fruits' })).not.toHaveAttribute('size');
      unmount();

      render(<Combobox label="Fruits" options={options} multiple defaultValue={['apple']} />);
      const input = screen.getByRole('combobox', { name: 'Fruits' });
      expect(input).toHaveAttribute('size', '1');

      await user.type(input, 'ban');
      expect(input).toHaveAttribute('size', '3');
    });

    it('shows each chosen option as a chip with its own part, and no placeholder once chosen', () => {
      const { container } = render(
        <Combobox label="Fruits" options={options} multiple defaultValue={['apple', 'banana']} placeholder="Pick" />,
      );
      const chips = container.querySelectorAll('.chipRoot');
      expect(Array.from(chips).map((chip) => chip.textContent)).toEqual(['Apple', 'Banana']);
      // A distinct part, so `::part(root)` on the field does not also restyle its chips.
      chips.forEach((chip) => expect(chip).toHaveAttribute('part', 'chip'));
      expect(screen.getByRole('combobox')).not.toHaveAttribute('placeholder');
    });

    it('shows the placeholder while nothing is chosen', () => {
      render(<Combobox label="Fruits" options={options} multiple placeholder="Pick" />);
      expect(screen.getByRole('combobox')).toHaveAttribute('placeholder', 'Pick');
    });

    it('adds a chip when an option is chosen and keeps the list open to choose more', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Combobox label="Fruits" options={options} multiple onValueChange={onValueChange} />);

      await user.click(screen.getByRole('button', { name: 'Open options' }));
      await user.click(await screen.findByRole('option', { name: 'Apple' }));
      await user.click(await screen.findByRole('option', { name: 'Cherry' }));

      expect(onValueChange).toHaveBeenLastCalledWith(['apple', 'cherry']);
      expect(screen.getByRole('button', { name: 'Remove Apple' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Remove Cherry' })).toBeInTheDocument();
    });

    it('removes a chip with its remove button', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(
        <Combobox
          label="Fruits"
          options={options}
          multiple
          defaultValue={['apple', 'banana', 'cherry']}
          onValueChange={onValueChange}
        />,
      );

      await user.click(screen.getByRole('button', { name: 'Remove Banana' }));
      expect(onValueChange).toHaveBeenCalledWith(['apple', 'cherry']);
      expect(screen.queryByRole('button', { name: 'Remove Banana' })).not.toBeInTheDocument();
    });

    it('clears every chip with the clear button, unless showClearIcon is off', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const { rerender } = render(
        <Combobox label="Fruits" options={options} multiple defaultValue={['apple']} onValueChange={onValueChange} />,
      );
      await user.click(screen.getByRole('button', { name: 'Clear' }));
      expect(onValueChange).toHaveBeenCalledWith([]);

      rerender(<Combobox label="Fruits" options={options} multiple value={['apple']} showClearIcon={false} />);
      expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
      // Individual chips stay removable.
      expect(screen.getByRole('button', { name: 'Remove Apple' })).toBeInTheDocument();
    });

    it('shows chips without remove buttons while read only, and disabled chips while disabled', () => {
      const { container, rerender } = render(
        <Combobox label="Fruits" options={options} multiple defaultValue={['apple']} readOnly />,
      );
      expect(container.querySelector('.chipRoot')).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Remove Apple' })).not.toBeInTheDocument();

      rerender(<Combobox label="Fruits" options={options} multiple defaultValue={['apple']} disabled />);
      expect(container.querySelector('.chipRoot')).toHaveAttribute('data-disabled');
    });

    it('ignores values that match no option', () => {
      const { container } = render(<Combobox label="Fruits" options={options} multiple defaultValue={['kiwi']} />);
      expect(container.querySelectorAll('.chipRoot')).toHaveLength(0);
    });
  });

  it('works without a ThemeProvider', () => {
    render(<Combobox label="Fruit" options={options} />);
    expect(screen.getByRole('combobox', { name: 'Fruit' })).toBeInTheDocument();
  });

  it('opens its list inside the ThemeProvider host, so the list keeps its tokens and styles', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <ThemeProvider mode={ThemeMode.Light} shadowRootType={ShadowRootType.None}>
        <Combobox label="Fruit" options={options} />
      </ThemeProvider>,
    );
    await user.click(screen.getByRole('button', { name: 'Open options' }));
    const list = await screen.findByRole('listbox');
    expect(container.firstElementChild).toContainElement(list);
  });

  it('has no accessibility violations in its main states', async () => {
    const { container } = render(
      <>
        <Combobox label="Default" options={options} />
        <Combobox label="Filled" options={options} defaultValue="apple" helperText="Helper" />
        <Combobox label="Invalid" options={options} invalid errorMessage="Error" required />
        <Combobox label="Disabled" options={options} disabled />
        <Combobox label="Read only" options={options} readOnly defaultValue="apple" />
        <Combobox label="Multiple" options={options} multiple defaultValue={['apple', 'banana']} />
        <Combobox label="Inverse" options={options} inverse size={ComboboxSize.Small} />
        <Combobox
          showLabel={false}
          aria-label="Search"
          options={options}
          startAdornment={<span aria-hidden="true">+</span>}
        />
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no accessibility violations while the list is open', async () => {
    const { baseElement } = render(
      <Combobox label="Fruit" options={options} defaultOpen defaultValue="banana" showItemIndicator />,
    );
    await screen.findByRole('listbox');
    // The list is portaled outside the render container, so the whole body is scanned. The page-level
    // `region` rule asks for landmarks around all content, which a bare test page never has.
    expect(await axe(baseElement, { rules: { region: { enabled: false } } })).toHaveNoViolations();
  });
});
