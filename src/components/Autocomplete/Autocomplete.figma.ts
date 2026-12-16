// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30227-15293
// source=src/components/Autocomplete/Autocomplete.tsx
// component=Autocomplete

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

// Not mapped, with the reason:
// - `state` (default, hover, focus) and `filled`: CSS states (:hover, :focus, data-filled).
// - `open`: a Base UI prop; pass `open` to show the suggestions.
// - `value` (TEXT, the input text): not mapped; the text is data, so it is the `value` or `defaultValue` prop.
// - `showStartAdornment`: mapped together with the `startAdornment` slot.
// - `menu` (INSTANCE_SWAP): mapped to the `menu` prop; plain strings can use `items` instead.
import figma from 'figma';

const instance = figma.selectedInstance;

const size = instance.getEnum('size', { medium: 'medium', small: 'small' });
const inverse = instance.getEnum('inverse', { False: false, True: true });
const invalid = instance.getEnum('invalid', { False: false, True: true });
const disabled = instance.getEnum('disabled', { False: false, True: true });
const readOnly = instance.getEnum('readOnly', { False: false, True: true });
const placeholder = instance.getString('placeholder');
const helperText = instance.getString('helperText');
const errorMessage = instance.getString('errorMessage');
const showHelperText = instance.getBoolean('showHelperText');
const showErrorMessage = instance.getBoolean('showErrorMessage');
const showTrigger = instance.getBoolean('showTrigger');
const showSearchButton = instance.getBoolean('showSearchButton');

export default {
  example: figma.code`<Autocomplete
  label="Label"
  size="${size}"
  inverse={${inverse}}
  invalid={${invalid}}
  disabled={${disabled}}
  readOnly={${readOnly}}
  placeholder="${placeholder}"
  helperText="${helperText}"
  showHelperText={${showHelperText}}
  errorMessage="${errorMessage}"
  showErrorMessage={${showErrorMessage}}
  showTrigger={${showTrigger}}
  showSearchButton={${showSearchButton}}
  items={['Item 1', 'Item 2', 'Item 3']}
/>`,
  imports: ['import { Autocomplete } from "@hcl-software/enchanted-react-components"'],
  id: 'autocomplete',
};
