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

import { useId } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete';
import { Field } from '@base-ui/react/field';
import CaretDownIcon from '@hcl-software/enchanted-icons-react/carbon/es/caret--down';
import CaretUpIcon from '@hcl-software/enchanted-icons-react/carbon/es/caret--up';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import SearchIcon from '@hcl-software/enchanted-icons-react/carbon/es/search';
import WarningIcon from '@hcl-software/enchanted-icons-react/carbon/es/warning';
import { cn } from '../../utils/cn';
import { usePortalContainer } from '../../theme/PortalContainerContext';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { FormLabel } from '../FormLabel';
import type { FormLabelProps } from '../FormLabel';
import { AutocompleteItem } from './AutocompleteItem';

/** Height of an {@link Autocomplete}. Maps to the Figma `size` property. */
export const AutocompleteSize = {
  /** Default size, 36px high. */
  Medium: 'medium',
  /** Compact size, 24px high. */
  Small: 'small',
} as const;

/** Union of the {@link AutocompleteSize} values. */
export type AutocompleteSizeType = (typeof AutocompleteSize)[keyof typeof AutocompleteSize];

/**
 * Props of the {@link Autocomplete}. Extends the Base UI `Autocomplete.Root` props for string
 * suggestions, so `value` (the text in the input), `defaultValue`, `onValueChange`, `open`,
 * `defaultOpen`, `onOpenChange`, `filter`, `name`, `form` and `submitOnItemClick` work as documented
 * there. The Figma `state` (default, hover, focus) and `filled` properties are CSS states, not props.
 */
export interface AutocompleteProps
  extends Omit<BaseAutocomplete.Root.Props<string>, 'children' | 'items' | 'disabled' | 'readOnly' | 'required'> {
  /** Extra class name for the root element. */
  className?: string;
  /** Inline style for the root element. */
  style?: CSSProperties;
  /**
   * Height of the field: `medium` (36px) or `small` (24px).
   * @default AutocompleteSize.Medium
   */
  size?: AutocompleteSizeType;
  /**
   * Uses light colors so the field stays readable on a dark or colored background. The popup keeps
   * its normal colors. Figma `inverse`.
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
   * Shows the text without a border or fill, and cannot be changed or opened. Figma `readOnly`.
   * @default false
   */
  readOnly?: boolean;
  /**
   * Marks the field as required for form validation and shows an asterisk after the `label`.
   * @default false
   */
  required?: boolean;
  /** Hint shown, in italic, while the field is empty. Figma `placeholder`. */
  placeholder?: string;
  /**
   * The suggestions, as plain strings. Typing filters them; picking one fills the input. Not a Figma
   * property: Figma shows the list as the `menu` instance, and this prop builds that list for the
   * common case. Ignored when `menu` is set.
   */
  items?: ReadonlyArray<string>;
  /**
   * Content of the suggestions list, replacing the list built from `items`; use
   * {@link AutocompleteItem}s. Figma `menu` (instance swap). You filter it yourself.
   */
  menu?: ReactNode;
  /**
   * Shows `startAdornment` before the text, such as a search icon. Figma `showStartAdornment`.
   * @default false
   */
  showStartAdornment?: boolean;
  /** Icon or other content shown before the text while `showStartAdornment` is on. Figma `startAdornment`. */
  startAdornment?: ReactNode;
  /**
   * Shows a button at the end that opens and closes the suggestions. A read-only field never shows
   * it. Figma `showTrigger` (off by default).
   * @default false
   */
  showTrigger?: boolean;
  /**
   * Shows a search button at the end that submits the form, for a field that is a search form on its
   * own. Pair it with `submitOnItemClick` so picking a suggestion also submits. A read-only field
   * never shows it. Figma `showSearchButton`.
   * @default false
   */
  showSearchButton?: boolean;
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
  /**
   * Extra options of the label, which is a {@link FormLabel}: the help icon, an action, an error icon
   * and helper text under the label. The label text, `required`, `invalid`, `disabled` and `inverse`
   * come from the field's own props.
   */
  labelProps?: Omit<FormLabelProps, 'label' | 'required' | 'invalid' | 'disabled' | 'inverse' | 'part'>;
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
  /**
   * Accessible name of the clear button, which shows while the field is focused and has text.
   * @default 'Clear'
   */
  clearLabel?: string;
  /**
   * Accessible name of the button that shows the suggestions, while `showTrigger` is on.
   * @default 'Show suggestions'
   */
  triggerLabel?: string;
  /**
   * Accessible name of the search button, while `showSearchButton` is on.
   * @default 'Search'
   */
  searchLabel?: string;
  /** Accessible name of the field when there is no visible `label`. */
  'aria-label'?: string;
}

/**
 * A text input with a list of suggestions. Users can type any text, and picking a suggestion fills
 * the input: the value is the text, not a remembered choice. Use it for search fields and lookups.
 * To pick one item from a short list, use a Select; to require a value from a long list, use a
 * Combobox.
 *
 * Builds on the Base UI `Autocomplete`: the label, helper text and error message are linked to the
 * input automatically. Styles live in the `ThemeProvider` boundary, and the popup renders inside it
 * too; override with tokens or `::part(root)`. Hover and focus appearances (the Figma `state`
 * property) and `filled` are CSS states, not props.
 *
 * @example
 * ```tsx
 * <Autocomplete label="City" placeholder="Start typing" items={['Berlin', 'Boston', 'Bristol']} />
 * ```
 */
export const Autocomplete = ({
  size = AutocompleteSize.Medium,
  inverse = false,
  invalid = false,
  disabled = false,
  readOnly = false,
  required = false,
  placeholder,
  items,
  menu,
  showStartAdornment = false,
  startAdornment,
  showTrigger = false,
  showSearchButton = false,
  label,
  showLabel = true,
  labelProps,
  helperText,
  showHelperText = true,
  errorMessage,
  showErrorMessage = true,
  clearLabel = 'Clear',
  triggerLabel = 'Show suggestions',
  searchLabel = 'Search',
  className,
  style,
  'aria-label': ariaLabel,
  onOpenChange,
  ...props
}: AutocompleteProps) => {
  const container = usePortalContainer();
  const triggerId = useId();
  const hasLabel = showLabel && Boolean(label);
  const hasHelper = showHelperText && Boolean(helperText);
  const hasError = invalid && showErrorMessage && Boolean(errorMessage);
  const editable = !readOnly && !disabled;

  return (
    <Field.Root
      className={cn('autocompleteRoot', className)}
      style={style}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      invalid={invalid}
      disabled={disabled}
      data-size={size}
      data-inverse={inverse ? '' : undefined}
      data-read-only={readOnly ? '' : undefined}
    >
      <BaseAutocomplete.Root
        {...props}
        items={items}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        onOpenChange={(open, eventDetails) => {
          // Read only shows the value and nothing else, as in Figma, so the list never opens, not even
          // from a click (`openOnInputClick`) or the arrow keys.
          if (open && readOnly) {
            eventDetails.cancel();
            return;
          }
          onOpenChange?.(open, eventDetails);
        }}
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
          />
        )}
        <BaseAutocomplete.InputGroup
          className="autocompleteGroup"
          onMouseDown={(event) => {
            // Base UI focuses the text box on any press in the group. Read only has no interaction
            // states, so a press there neither focuses it nor colors the label. Keyboard focus still works.
            if (readOnly) event.preventBaseUIHandler();
          }}
        >
          {showStartAdornment && startAdornment && <span className="autocompleteStartAdornment">{startAdornment}</span>}
          <BaseAutocomplete.Input
            className="autocompleteInput"
            placeholder={placeholder}
            aria-label={ariaLabel}
            onMouseDown={(event) => {
              // A press neither focuses the text box nor places a text caret in it. The caret a keyboard-focused
              // read-only field would draw is hidden in the styles (`caret-color`).
              if (readOnly) event.preventDefault();
            }}
          />
          {editable && (
            <BaseAutocomplete.Clear
              className="autocompleteClear"
              aria-label={clearLabel}
              render={
                <Button
                  variant={ButtonVariant.Text}
                  color={ButtonColor.Neutral}
                  size={ButtonSize.Small}
                  inverse={inverse}
                  iconButton
                  icon={<CloseIcon aria-hidden />}
                />
              }
            />
          )}
          {invalid && (
            <span className="autocompleteErrorIcon">
              <WarningIcon className="autocompleteIcon" aria-hidden />
            </span>
          )}
          {showTrigger && !readOnly && (
            <BaseAutocomplete.Trigger
              id={triggerId}
              className="autocompleteTrigger"
              // Base UI labels the trigger with the field label ("City"). It names the button itself instead,
              // so the button says what it does.
              aria-labelledby={triggerId}
              aria-label={triggerLabel}
              render={
                <Button
                  variant={ButtonVariant.Text}
                  color={ButtonColor.Neutral}
                  size={ButtonSize.Small}
                  inverse={inverse}
                  iconButton
                  icon={
                    <>
                      <CaretDownIcon className="autocompleteCaretDown" aria-hidden />
                      <CaretUpIcon className="autocompleteCaretUp" aria-hidden />
                    </>
                  }
                />
              }
            />
          )}
          {showSearchButton && !readOnly && (
            <Button
              className="autocompleteSearch"
              type="submit"
              variant={ButtonVariant.Text}
              color={ButtonColor.Neutral}
              size={ButtonSize.Small}
              inverse={inverse}
              iconButton
              icon={<SearchIcon aria-hidden />}
              aria-label={searchLabel}
              disabled={disabled}
            />
          )}
        </BaseAutocomplete.InputGroup>
        {/* `null` means "no provider yet" and would render the popup nowhere; `undefined` falls back to document.body. */}
        <BaseAutocomplete.Portal container={container ?? undefined}>
          <BaseAutocomplete.Positioner sideOffset={0} className="autocompletePositioner">
            <BaseAutocomplete.Popup className="menuPopup autocompletePopup" data-size={size}>
              <BaseAutocomplete.List className="menuList">
                {menu ??
                  ((item: string) => (
                    <AutocompleteItem key={item} value={item}>
                      {item}
                    </AutocompleteItem>
                  ))}
              </BaseAutocomplete.List>
            </BaseAutocomplete.Popup>
          </BaseAutocomplete.Positioner>
        </BaseAutocomplete.Portal>
      </BaseAutocomplete.Root>
      {hasHelper && <Field.Description className="autocompleteHelperText">{helperText}</Field.Description>}
      {hasError && (
        <Field.Error className="autocompleteErrorMessage" match>
          {errorMessage}
        </Field.Error>
      )}
    </Field.Root>
  );
};
