// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=29413-15140
// source=src/components/Combobox/Combobox.tsx
// component=Combobox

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

// Omitted on purpose: `state` (default, hover, focus) and `filled` are CSS states, not props.
// Not mapped: the FormLabel instance's `showHelpIcon`, `showActionButton`, `showErrorIcon` and
// `helperText` (set them through `labelProps`); `value` (a TEXT property that carries sample
// content; use the `value` or `defaultValue` prop); the `menu` slot (the list is built from the
// `options` prop); and the `children` chips slot (chips are built from the chosen `value`s).
// `options` has no Figma property: the list rows are content, not design.
import figma from 'figma';

const instance = figma.selectedInstance;
const formLabel = instance.findInstance('FormLabel');
// `findInstance` returns an error handle when the layer is missing; fall back to no label then.
const hasFormLabel = formLabel.type === 'INSTANCE';
const label = hasFormLabel ? formLabel.getString('label') : '';
const required = hasFormLabel ? formLabel.getBoolean('required') : false;
const showLabel = instance.getBoolean('showLabel');
const placeholder = instance.getString('placeholder');
const helperText = instance.getString('helperText');
const showHelperText = instance.getBoolean('showHelperText');
const errorMessage = instance.getString('errorMessage');
const showErrorMessage = instance.getBoolean('showErrorMessage');
const showStartAdornment = instance.getBoolean('showStartAdornment');
const showTrigger = instance.getBoolean('showTrigger');
const showClearIcon = instance.getBoolean('showClearIcon');
const size = instance.getEnum('size', { medium: 'medium', small: 'small' });
const multiple = instance.getEnum('multiple', { False: false, True: true });
const invalid = instance.getEnum('invalid', { False: false, True: true });
const disabled = instance.getEnum('disabled', { False: false, True: true });
const readOnly = instance.getEnum('readOnly', { False: false, True: true });
const inverse = instance.getEnum('inverse', { False: false, True: true });
const open = instance.getEnum('open', { False: false, True: true });

export default {
  example: figma.code`<Combobox
  options={options}
  label="${label}"
  showLabel={${showLabel}}
  required={${required}}
  placeholder="${placeholder}"
  size="${size}"
  multiple={${multiple}}
  invalid={${invalid}}
  disabled={${disabled}}
  readOnly={${readOnly}}
  inverse={${inverse}}
  open={${open}}
  helperText="${helperText}"
  showHelperText={${showHelperText}}
  errorMessage="${errorMessage}"
  showErrorMessage={${showErrorMessage}}
  showStartAdornment={${showStartAdornment}}
  showTrigger={${showTrigger}}
  showClearIcon={${showClearIcon}}
/>`,
  imports: ['import { Combobox } from "@hcl-software/enchanted-react-components"'],
  id: 'combobox',
  metadata: { nestable: true },
};
