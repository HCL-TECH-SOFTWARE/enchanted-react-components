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
import type { CSSProperties, ReactNode } from 'react';
import { Combobox as BaseCombobox } from '@base-ui/react/combobox';
import { Field } from '@base-ui/react/field';
import CaretDownIcon from '@hcl-software/enchanted-icons-react/carbon/es/caret--down';
import CaretUpIcon from '@hcl-software/enchanted-icons-react/carbon/es/caret--up';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import WarningIcon from '@hcl-software/enchanted-icons-react/carbon/es/warning';
import { cn } from '../../utils/cn';
import { usePortalContainer } from '../../theme/PortalContainerContext';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { Chip } from '../Chip';
import { FormLabel } from '../FormLabel';
import type { FormLabelProps } from '../FormLabel';
import { ListItem } from '../ListItem';

/** Height of a {@link Combobox}. Maps to the Figma `size` property. */
export const ComboboxSize = {
  /** Default size, 36px high. */
  Medium: 'medium',
  /** Compact size, 24px high. */
  Small: 'small',
} as const;

/** Union of the {@link ComboboxSize} values. */
export type ComboboxSizeType = (typeof ComboboxSize)[keyof typeof ComboboxSize];

/** One choice in the list of a {@link Combobox}. */
export interface ComboboxOption {
  /** Stable identifier of the option. This is what `value` and `onValueChange` carry. */
  value: string;
  /** Text shown in the list, in the field once chosen, and in a chip when `multiple`. Typing filters on it. */
  label: string;
  /**
   * Makes the option unavailable: it is shown dimmed and cannot be chosen.
   * @default false
   */
  disabled?: boolean;
}

/** Props that both selection modes of the {@link Combobox} share. */
export interface ComboboxBaseProps {
  /** Extra class name for the root element. */
  className?: string;
  /** Inline style for the root element. */
  style?: CSSProperties;
  /**
   * The choices in the list. Typing in the field filters them by `label`. Pass a stable array (for
   * example a constant or a memoized value) so the list is not rebuilt on every render.
   */
  options: ComboboxOption[];
  /**
   * Height of the field: `medium` (36px) or `small` (24px).
   * @default ComboboxSize.Medium
   */
  size?: ComboboxSizeType;
  /**
   * Uses light colors so the field stays readable on a dark or colored background. The popup keeps
   * its light surface, as in Figma. Figma `inverse`.
   * @default false
   */
  inverse?: boolean;
  /**
   * Marks the field as failing validation: error colors and icon, `aria-invalid`, and the
   * `errorMessage`. Figma `invalid`.
   * @default false
   */
  invalid?: boolean;
  /**
   * Blocks interaction and dims the field. Figma `disabled`.
   * @default false
   */
  disabled?: boolean;
  /**
   * Shows the chosen value without a border, fill or interaction states (the label keeps its color on
   * focus). The user can read it but not change it; a click does not focus the text box, no text caret
   * or hover state appears, and the list never opens. Keyboard focus still reaches it. Figma `readOnly`.
   * @default false
   */
  readOnly?: boolean;
  /**
   * Marks the field as required for form validation and shows an asterisk after the `label`.
   * @default false
   */
  required?: boolean;
  /** Hint shown, in italic, while nothing is chosen and nothing is typed. Figma `placeholder`. */
  placeholder?: string;
  /**
   * Text above the field, linked to it. Without it the field needs an `aria-label`. `required` also
   * shows an asterisk after it. Figma `label` (on the nested FormLabel).
   */
  label?: string;
  /**
   * Shows the `label`. Set to `false` for a field without visible text; then provide an `aria-label`.
   * Figma `showLabel`.
   * @default true
   */
  showLabel?: boolean;
  /** Supporting text under the field. Rendered only when set and `showHelperText` is `true`. Figma `helperText`. */
  helperText?: string;
  /**
   * Shows the `helperText`. Figma `showHelperText` (off by default there, but the text only renders
   * when you set it).
   * @default true
   */
  showHelperText?: boolean;
  /** Message shown under the field while `invalid` is `true`. Ignored otherwise. Figma `errorMessage`. */
  errorMessage?: string;
  /**
   * Shows the `errorMessage` while `invalid` is `true`. Figma `showErrorMessage`.
   * @default true
   */
  showErrorMessage?: boolean;
  /** Content before the text, such as an icon. Figma `startAdornment` (instance swap). */
  startAdornment?: ReactNode;
  /**
   * Shows the `startAdornment`. Figma `showStartAdornment` (off by default there, but the slot only
   * renders when you set it).
   * @default true
   */
  showStartAdornment?: boolean;
  /**
   * Shows the caret button that opens and closes the list. Hidden automatically while `readOnly`.
   * Figma `showTrigger`.
   * @default true
   */
  showTrigger?: boolean;
  /**
   * Shows the button that clears every chosen option, when `multiple` and something is chosen. A
   * single-choice field always offers it while it has a value. Never shown when `readOnly` or
   * `disabled`. Figma `showClearIcon` (multiple only).
   * @default true
   */
  showClearIcon?: boolean;
  /**
   * Shows a check mark in front of the chosen option(s) in the list. Reserves the space for it, as
   * the Figma ListItem `showIndicator` does. Chosen options are always marked for assistive
   * technology, whether or not the check mark is shown.
   * @default false
   */
  showItemIndicator?: boolean;
  /**
   * Whether the list is open, when controlled. Figma `open`. Use `defaultOpen` for an uncontrolled field.
   */
  open?: boolean;
  /** Whether the list starts open, when uncontrolled. */
  defaultOpen?: boolean;
  /** Called when the list opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Called with the text in the field whenever the user types or a choice changes it. */
  onInputValueChange?: (inputValue: string) => void;
  /** Name submitted with a form. */
  name?: string;
  /** `id` of the text box, which the label points to. */
  id?: string;
  /** Accessible name of the text box. Needed when there is no visible `label`. */
  'aria-label'?: string;
  /**
   * Extra options of the label, which is a {@link FormLabel}: the help icon, an action, an error icon
   * and helper text under the label. Figma exposes these on the nested FormLabel instance
   * (`showHelpIcon`, `showActionButton`, `showErrorIcon`, `showHelperText`, `helperText`). The label
   * text, `required`, `invalid`, `disabled` and `inverse` come from the field's own props.
   */
  labelProps?: Omit<FormLabelProps, 'label' | 'required' | 'invalid' | 'disabled' | 'inverse' | 'part'>;
  /**
   * Accessible name of the button that clears the value. Pass a translated string in non-English UIs.
   * @default 'Clear'
   */
  clearLabel?: string;
  /**
   * Accessible name of the caret button. Pass a translated string in non-English UIs.
   * @default 'Open options'
   */
  triggerLabel?: string;
}

/** Props of a {@link Combobox} where the user chooses one option. */
export interface ComboboxSingleProps extends ComboboxBaseProps {
  /**
   * Lets the user choose one option. Figma `multiple` is `False`.
   * @default false
   */
  multiple?: false;
  /** `value` of the chosen option, when controlled. `null` means nothing is chosen. */
  value?: string | null;
  /** `value` of the option chosen at the start, when uncontrolled. */
  defaultValue?: string | null;
  /** Called with the `value` of the chosen option, or `null` once the field is cleared. */
  onValueChange?: (value: string | null) => void;
}

/** Props of a {@link Combobox} where the user chooses several options, shown as chips. */
export interface ComboboxMultipleProps extends ComboboxBaseProps {
  /** Lets the user choose several options, shown as chips. Figma `multiple` is `True`. */
  multiple: true;
  /** `value`s of the chosen options, when controlled. */
  value?: string[];
  /** `value`s of the options chosen at the start, when uncontrolled. */
  defaultValue?: string[];
  /** Called with the `value`s of all chosen options each time one is added or removed. */
  onValueChange?: (value: string[]) => void;
}

/**
 * Props of the {@link Combobox}. Set `multiple` to choose between one option (`value` is a string) and
 * several (`value` is a list of strings). The Figma `state` (default, hover, focus) and `filled`
 * properties are CSS states, not props.
 */
export type ComboboxProps = ComboboxSingleProps | ComboboxMultipleProps;

/** What `value` holds for either selection mode. */
type ComboboxValue = string | string[] | null;

/**
 * Lets a user pick one option, or several, from a list, and type to filter it. Use it for a longer
 * list whose value must come from the list; use Select for a short list, and a TextField for free text.
 *
 * Builds on the Base UI `Combobox` inside a `Field`: the label, helper text and error message are
 * linked to the text box automatically. The chosen options of a `multiple` field are
 * {@link Chip}s. The list uses the Menu popup surface and its rows are {@link ListItem}s, as in
 * Select. It opens in a portal that stays inside the `ThemeProvider` boundary, so it keeps its styles. Styles live in that boundary; override with tokens or `::part(root)`. Hover and
 * focus appearances (the Figma `state` property) and `filled` are CSS states, not props.
 *
 * @example
 * ```tsx
 * <Combobox
 *   label="Fruit"
 *   placeholder="Pick a fruit"
 *   options={[
 *     { value: 'apple', label: 'Apple' },
 *     { value: 'pear', label: 'Pear' },
 *   ]}
 * />
 * ```
 *
 * @example
 * ```tsx
 * <Combobox multiple label="Fruits" options={fruits} defaultValue={['apple']} />
 * ```
 */
export const Combobox = (props: ComboboxProps) => {
  const {
    options,
    size = ComboboxSize.Medium,
    inverse = false,
    invalid = false,
    disabled = false,
    readOnly = false,
    required,
    placeholder,
    label,
    showLabel = true,
    helperText,
    showHelperText = true,
    errorMessage,
    showErrorMessage = true,
    startAdornment,
    showStartAdornment = true,
    showTrigger = true,
    showClearIcon = true,
    showItemIndicator = false,
    open,
    defaultOpen,
    onOpenChange,
    onInputValueChange,
    name,
    id,
    'aria-label': ariaLabel,
    labelProps,
    clearLabel = 'Clear',
    triggerLabel = 'Open options',
    className,
    style,
  } = props;
  const multiple = props.multiple === true;

  const portalContainer = usePortalContainer();
  // State rather than a ref object so the popup is positioned once the group exists.
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  // Base UI marks the highlighted row the same way for pointer hover and arrow keys. Figma gives them
  // different looks (hover fill, focus stroke), so the last highlight reason picks one.
  const [keyboardHighlight, setKeyboardHighlight] = useState(false);

  // The component always controls the Base UI open state, so it can keep a read-only list closed and
  // close the list when Tab moves focus away (Base UI only closes on focus moving to another element).
  const [internalOpen, setInternalOpen] = useState(defaultOpen ?? false);
  const isOpen = open ?? internalOpen;
  const changeOpen = (next: boolean) => {
    // Read only shows the value and nothing else, as in Figma, so the list never opens.
    if (next && readOnly) return;
    if (!next) setKeyboardHighlight(false);
    setInternalOpen(next);
    onOpenChange?.(next);
  };

  // Typed text sizes the text box after the chips, so it only wraps to its own line when the text no
  // longer fits beside them.
  const [inputText, setInputText] = useState('');

  // The component always controls the Base UI value, so the chips' own remove buttons can edit it too.
  const [internalValue, setInternalValue] = useState<ComboboxValue>(props.defaultValue ?? (multiple ? [] : null));
  const value: ComboboxValue = props.value !== undefined ? props.value : internalValue;

  const selected: ComboboxOption[] = (Array.isArray(value) ? value : value === null ? [] : [value])
    .map((optionValue) => options.find((option) => option.value === optionValue))
    .filter((option): option is ComboboxOption => option !== undefined);
  const hasValue = selected.length > 0;

  const commit = (next: ComboboxValue) => {
    setInternalValue(next);
    // `props.onValueChange` takes a string, or a list, depending on `multiple`; the union cannot be narrowed here.
    (props.onValueChange as ((changed: ComboboxValue) => void) | undefined)?.(next);
  };

  const hasLabel = showLabel && Boolean(label);
  const hasHelper = showHelperText && Boolean(helperText);
  const hasError = invalid && showErrorMessage && Boolean(errorMessage);
  const editable = !readOnly && !disabled;
  const hasClear = editable && hasValue && (multiple ? showClearIcon : true);
  const hasTrigger = showTrigger && !readOnly;

  const clearButton = hasClear && (
    <BaseCombobox.Clear
      render={
        <Button
          iconButton
          icon={<CloseIcon aria-hidden />}
          variant={ButtonVariant.Text}
          color={ButtonColor.Neutral}
          size={ButtonSize.Small}
          inverse={inverse}
          className="comboboxClear"
          aria-label={clearLabel}
        />
      }
    />
  );

  const input = (
    <BaseCombobox.Input
      className="comboboxInput"
      // Chips stand in for the hint, so it is only shown while nothing is chosen.
      placeholder={multiple && hasValue ? undefined : placeholder}
      aria-label={ariaLabel}
      // Beside chips the box is as wide as its text (at least one character), not the browser default
      // of about 20 characters, which pushed it to a second line next to a single chip.
      size={multiple && hasValue ? Math.max(inputText.length, 1) : undefined}
      onKeyDown={(event) => {
        if (event.key === 'Tab' && isOpen) changeOpen(false);
      }}
      onMouseDown={(event) => {
        // Read only has no interaction states, so a press neither focuses the text box nor places a
        // text caret in it (some browsers draw one despite `caret-color`). Keyboard focus still works.
        if (readOnly) event.preventDefault();
      }}
    />
  );

  return (
    <Field.Root
      className={cn('comboboxRoot', className)}
      style={style}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      invalid={invalid}
      disabled={disabled}
      data-size={size}
      data-multiple={multiple ? '' : undefined}
      data-inverse={inverse ? '' : undefined}
      data-read-only={readOnly ? '' : undefined}
    >
      {hasLabel && (
        <FormLabel
          {...labelProps}
          // A distinct part, so `::part(root)` on a field does not also restyle its label.
          part="label"
          label={label as string}
          required={required}
          invalid={invalid}
          disabled={disabled}
          inverse={inverse}
          // With chips, the error icon moves to the label so it does not take room from the chips (Figma).
          showErrorIcon={labelProps?.showErrorIcon ?? (multiple && invalid)}
        />
      )}
      <BaseCombobox.Root<ComboboxOption, boolean>
        items={options}
        multiple={multiple}
        value={multiple ? selected : selected[0] ?? null}
        onValueChange={(next) => {
          if (Array.isArray(next)) commit(next.map((option) => option.value));
          else commit(next ? next.value : null);
        }}
        isItemEqualToValue={(item, chosen) => item.value === chosen.value}
        itemToStringLabel={(option) => option.label}
        itemToStringValue={(option) => option.value}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        open={isOpen}
        onOpenChange={changeOpen}
        onInputValueChange={(next) => {
          setInputText(next);
          onInputValueChange?.(next);
        }}
        onItemHighlighted={(_item, details) => {
          // `none` (such as the highlight moving after filtering) keeps the current look.
          if (details.reason !== 'none') setKeyboardHighlight(details.reason === 'keyboard');
        }}
        name={name}
        id={id}
      >
        <BaseCombobox.InputGroup
          ref={setAnchor}
          className="comboboxInputGroup"
          data-invalid={invalid ? '' : undefined}
          onMouseDown={(event) => {
            // Base UI focuses the text box on any press in the group. Read only has no interaction
            // states, so a press there neither focuses it nor colors the label.
            if (readOnly) event.preventBaseUIHandler();
          }}
        >
          {showStartAdornment && startAdornment && <span className="comboboxStartAdornment">{startAdornment}</span>}
          {multiple ? (
            <BaseCombobox.Chips className="comboboxChips">
              {selected.map((option) => (
                <BaseCombobox.Chip
                  key={option.value}
                  render={
                    <Chip
                      // A distinct part, so `::part(root)` on a field does not also restyle its chips.
                      part="chip"
                      label={option.label}
                      inverse={inverse}
                      disabled={disabled}
                      showClose={editable}
                      onClose={() => commit(selected.filter((item) => item !== option).map((item) => item.value))}
                    />
                  }
                />
              ))}
              {input}
            </BaseCombobox.Chips>
          ) : (
            input
          )}
          {clearButton}
          {!multiple && invalid && !readOnly && (
            // Only while invalid and editable: in Figma the slot takes no room (and no gap) otherwise, and a
            // read-only invalid field shows only the error label and message.
            <span className="comboboxErrorIcon">
              <WarningIcon className="comboboxIcon" aria-hidden />
            </span>
          )}
          {hasTrigger && (
            <BaseCombobox.Trigger className="comboboxTrigger" aria-label={triggerLabel} aria-labelledby={undefined}>
              <CaretDownIcon className="comboboxIcon comboboxCaretDown" aria-hidden />
              <CaretUpIcon className="comboboxIcon comboboxCaretUp" aria-hidden />
            </BaseCombobox.Trigger>
          )}
        </BaseCombobox.InputGroup>
        <BaseCombobox.Portal container={portalContainer ?? undefined}>
          <BaseCombobox.Positioner
            anchor={anchor}
            className="comboboxPositioner"
            // The theme and direction come from the host, which the portal container sits in.
            {...{ part: 'positioner' }}
            sideOffset={0}
            data-size={size}
          >
            <BaseCombobox.Popup
              // `menuPopup` and `menuList` give it the Menu surface, as Select does.
              className="menuPopup comboboxPopup"
              {...{ part: 'popup' }}
              data-size={size}
              data-keyboard-highlight={keyboardHighlight ? '' : undefined}
            >
              <BaseCombobox.List className="menuList comboboxList">
                {(option: ComboboxOption) => (
                  <ListItem
                    key={option.value}
                    // The Base UI item adds the option role, keyboard handling and the
                    // `data-highlighted` / `data-selected` states the ListItem styles use.
                    render={<BaseCombobox.Item value={option} disabled={option.disabled} />}
                    className="comboboxItem"
                    label={option.label}
                    size={size}
                    disabled={option.disabled}
                    // ListItem shows the check mark while the Base UI item is `data-selected`.
                    showIndicator={showItemIndicator}
                  />
                )}
              </BaseCombobox.List>
            </BaseCombobox.Popup>
          </BaseCombobox.Positioner>
        </BaseCombobox.Portal>
      </BaseCombobox.Root>
      {hasHelper && <Field.Description className="comboboxHelperText">{helperText}</Field.Description>}
      {hasError && (
        <Field.Error className="comboboxErrorMessage" match>
          {errorMessage}
        </Field.Error>
      )}
    </Field.Root>
  );
};
