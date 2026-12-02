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

// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=4278-43247
// source=src/components/Avatar/Avatar.tsx
// component=Avatar
// Prop names follow the Figma property names (as returned by MCP). Align them with the
// Avatar props interface once src/components/Avatar/Avatar.tsx is implemented and reviewed.
// `showImage` has no image layer or property in Figma, so the image source is not mapped.
import figma from 'figma';

const instance = figma.selectedInstance;

const variant = instance.getEnum('variant', { circular: 'circular', rounded: 'rounded' });
const size = instance.getEnum('size', {
  '16px': '16px',
  '24px': '24px',
  '32px': '32px',
  '40px': '40px',
  '56px': '56px',
  '72px': '72px',
  thumbnail: 'thumbnail',
});
const color = instance.getEnum('color', {
  default: 'default',
  green: 'green',
  red: 'red',
  teal: 'teal',
  orange: 'orange',
  blue: 'blue',
  yellow: 'yellow',
  indigo: 'indigo',
  lime: 'lime',
  purple: 'purple',
  magenta: 'magenta',
});
const emphasis = instance.getEnum('emphasis', { subtle: 'subtle', bold: 'bold' });
const border = instance.getEnum('border', { True: true, False: false });
const letter = instance.getString('letter');
const showLetter = instance.getBoolean('showLetter');
const icon = instance.getInstanceSwap('icon');
const showIcon = instance.getBoolean('showIcon');
const showBadge = instance.getBoolean('showBadge');

let iconCode;
if (showIcon && icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example;
}

export default {
  example: figma.code`<Avatar
  variant="${variant}"
  size="${size}"
  color="${color}"
  emphasis="${emphasis}"
  border={${border}}
  showBadge={${showBadge}}
  icon={${iconCode}}
>
  ${showLetter ? letter : undefined}
</Avatar>`,
  imports: ['import { Avatar } from "@hcl-software/enchanted-react-components"'],
  id: 'avatar',
  metadata: { nestable: true },
};
