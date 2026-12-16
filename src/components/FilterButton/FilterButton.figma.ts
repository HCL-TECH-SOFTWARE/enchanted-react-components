// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=31100-17897
// source=src/components/FilterButton/FilterButton.tsx
// component=FilterButton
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
const count = instance.getString('count');
const showCount = instance.getBoolean('showCount');
const startIcon = instance.getInstanceSwap('startIcon');
const showStartIcon = instance.getBoolean('showStartIcon');
const endIcon = instance.getInstanceSwap('endIcon');
const showEndIcon = instance.getBoolean('showEndIcon');
const size = instance.getEnum('size', { medium: 'medium', small: 'small' });
const inverse = instance.getEnum('inverse', { False: false, True: true });
const disabled = instance.getEnum('disabled', { False: false, True: true });
const pressed = instance.getEnum('pressed', { False: false, True: true });
// `state` (default, hover, focus, active) is intentionally omitted: it is expressed with CSS states.
// `showCount` and `showStartIcon` map to the presence of `count` and `startIcon`.

export default {
  example: figma.code`<FilterButton
  size="${size}"
  inverse={${inverse}}
  disabled={${disabled}}
  pressed={${pressed}}
  count={${showCount ? `"${count}"` : undefined}}
  startIcon={${showStartIcon ? startIcon : undefined}}
  endIcon={${endIcon}}
  showEndIcon={${showEndIcon}}
>
  ${label}
</FilterButton>`,
  imports: ['import { FilterButton } from "@hcl-software/enchanted-react-components"'],
  id: 'filter-button',
};
