// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=31190-13581
// source=src/components/AvatarGroup/AvatarGroup.tsx
// component=AvatarGroup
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

// The `avatars` slot maps to `children`; its Avatar instances render through the Avatar template. `overflowAriaLabel`, `overflowPeople`, `onOverflowClick` and `renderOverflow` are code-only and have no
// Figma property. Validated locally only; publishing to Figma is not allowed in this phase.
import figma from 'figma';

const instance = figma.selectedInstance;

const size = instance.getEnum('size', { '24px': '24px', '32px': '32px', '40px': '40px' });
const surface = instance.getEnum('surface', {
  primary: 'primary',
  canvas: 'canvas',
  secondary: 'secondary',
  tertiary: 'tertiary',
  primaryInverse: 'primaryInverse',
  canvasInverse: 'canvasInverse',
  none: 'none',
});
const showOverflow = instance.getBoolean('showOverflow');
const overflowLabel = instance.getString('overflowLabel');
const avatars = instance.getSlot('avatars');

export default {
  example: figma.code`<AvatarGroup
  size="${size}"
  surface="${surface}"
  showOverflow={${showOverflow}}
  overflowLabel="${overflowLabel}"
>
  ${avatars}
</AvatarGroup>`,
  imports: ['import { AvatarGroup } from "@hcl-software/enchanted-react-components"'],
  id: 'avatar-group',
  metadata: { nestable: true },
};
