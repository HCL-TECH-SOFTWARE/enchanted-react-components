// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=31099-17849
// source=src/components/SplitButton/SplitButton.tsx
// component=SplitButton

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

// Not mapped: the nested `button` and `trigger` instances' icons and states. Their icons are code
// props (`startIcon`, `endIcon`, `triggerIcon`), their hover, focus and active states are CSS, and
// the trigger keeps its active look and shows a caret up while the menu is open. The menu rows have no
// Figma property; they are passed as `menuItems`. Local template only: never published (AGENTS.md).
import figma from 'figma';

const instance = figma.selectedInstance;
const button = instance.findInstance('button');
// `findInstance` returns an error handle when the layer is missing; fall back to the Figma default.
const label = button.type === 'INSTANCE' ? button.getString('label') : 'Button';

// VARIANT properties (every option listed)
const disabled = instance.getEnum('disabled', { False: false, True: true });
const inverse = instance.getEnum('inverse', { False: false, True: true });
const variant = instance.getEnum('variant', { contained: 'contained', outlined: 'outlined' });
const color = instance.getEnum('color', { brand: 'brand', neutral: 'neutral', error: 'error' });
const size = instance.getEnum('size', { medium: 'medium', small: 'small' });

export default {
  example: figma.code`<SplitButton
  variant="${variant}"
  color="${color}"
  size="${size}"
  inverse={${inverse}}
  disabled={${disabled}}
  triggerLabel="More options"
  menuItems={<MenuItem>Action</MenuItem>}
>
  ${label}
</SplitButton>`,
  imports: ['import { SplitButton, MenuItem } from "@hcl-software/enchanted-react-components"'],
  id: 'split-button',
};
