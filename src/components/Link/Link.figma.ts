// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=10812-145652
// source=src/components/Link/Link.tsx
// component=Link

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
// - `state` (default, hover, focus, active, visited): CSS states (:hover, :focus-visible, :active, :visited).
// - `textStyle` (body-sm, body-md, label-sm, label-md): a design-time preview only; a link inherits the font.
import figma from 'figma';

const instance = figma.selectedInstance;

const color = instance.getEnum('color', {
  brand: 'brand',
  neutral: 'neutral',
  neutralSecondary: 'neutralSecondary',
});
const underline = instance.getEnum('underline', { always: 'always', hover: 'hover' });
const inverse = instance.getEnum('inverse', { False: false, True: true });
const disabled = instance.getEnum('disabled', { False: false, True: true });
const external = instance.getBoolean('external');
const label = instance.getString('label');

export default {
  example: figma.code`<Link
  href="#"
  color="${color}"
  underline="${underline}"
  inverse={${inverse}}
  disabled={${disabled}}
  external={${external}}
>
  ${label}
</Link>`,
  imports: ['import { Link } from "@hcl-software/enchanted-react-components"'],
  id: 'link',
};
