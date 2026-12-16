// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1443-48830
// source=src/components/Chip/Chip.tsx
// component=Chip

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

// Omitted on purpose: `state` (default, hover, focus, active are CSS states, not props).
import figma from 'figma';

const instance = figma.selectedInstance;

const label = instance.getString('label');
const variant = instance.getEnum('variant', { filled: 'filled', outlined: 'outlined' });
const inverse = instance.getEnum('inverse', { False: false, True: true });
const disabled = instance.getEnum('disabled', { False: false, True: true });
const pressed = instance.getEnum('pressed', { False: false, True: true });
const showAvatar = instance.getBoolean('showAvatar');
const avatar = instance.getInstanceSwap('avatar');
const showActions = instance.getBoolean('showActions');
const showClose = instance.getBoolean('showClose');
const showToggleButton = instance.getBoolean('showToggleButton');

export default {
  example: figma.code`<Chip
  label="${label}"
  variant="${variant}"
  inverse={${inverse}}
  disabled={${disabled}}
  pressed={${pressed}}
  showAvatar={${showAvatar}}
  avatar={${avatar}}
  showActions={${showActions}}
  showClose={${showClose}}
  showToggleButton={${showToggleButton}}
/>`,
  imports: ['import { Chip } from "@hcl-software/enchanted-react-components"'],
  id: 'chip',
};
