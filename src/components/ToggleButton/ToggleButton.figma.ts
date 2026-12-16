// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=6009-64267
// source=src/components/ToggleButton/ToggleButton.tsx
// component=ToggleButton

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

import figma from 'figma';

const instance = figma.selectedInstance;

const label = instance.getString('label');
const showLabel = instance.getBoolean('showLabel');
const icon = instance.getInstanceSwap('icon');
const pressedIcon = instance.getInstanceSwap('pressedIcon');
const showIcon = instance.getBoolean('showIcon');
const variant = instance.getEnum('variant', { outlined: 'outlined', text: 'text' });
const size = instance.getEnum('size', { medium: 'medium', small: 'small', extraSmall: 'extraSmall' });
const disablePadding = instance.getEnum('disablePadding', { False: false, True: true });
const inverse = instance.getEnum('inverse', { False: false, True: true });
const disabled = instance.getEnum('disabled', { False: false, True: true });
const pressed = instance.getEnum('pressed', { False: false, True: true });
// `state` (default, hover, focus, active) is intentionally omitted: it is expressed with CSS states.
// `groupPosition` is intentionally omitted: ToggleButtonGroup sets it through first, middle and last child styling.

export default {
  example: figma.code`<ToggleButton
  variant="${variant}"
  size="${size}"
  disablePadding={${disablePadding}}
  inverse={${inverse}}
  disabled={${disabled}}
  pressed={${pressed}}
  icon={${showIcon ? icon : undefined}}
  pressedIcon={${showIcon ? pressedIcon : undefined}}
>
  ${showLabel ? label : undefined}
</ToggleButton>`,
  imports: ['import { ToggleButton } from "@hcl-software/enchanted-react-components"'],
  id: 'toggle-button',
};
