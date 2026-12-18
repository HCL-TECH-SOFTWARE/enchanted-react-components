// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=19860-177710
// source=src/components/Fab/Fab.tsx
// component=Fab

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

// Omitted on purpose: `state` (default, hover, focus, active) is CSS, not a prop. `showBadge` is
// left out until the Badge component exists.
import figma from 'figma';

const instance = figma.selectedInstance;

const variant = instance.getEnum('variant', { contained: 'contained', outlined: 'outlined', ai: 'ai' });
const disabled = instance.getEnum('disabled', { False: false, True: true });
const extended = instance.getBoolean('extended');
const label = instance.getString('label');
const icon = instance.getInstanceSwap('icon');

export default {
  example: figma.code`<Fab
  variant="${variant}"
  disabled={${disabled}}
  extended={${extended}}
  label="${label}"
  icon={${icon}}
  aria-label="${label}"
/>`,
  imports: ['import { Fab } from "@hcl-software/enchanted-react-components"'],
  id: 'fab',
};
