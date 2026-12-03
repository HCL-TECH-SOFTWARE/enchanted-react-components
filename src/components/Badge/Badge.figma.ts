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

// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=11517-142163
// source=src/components/Badge/Badge.tsx
// component=Badge
import figma from 'figma';

const instance = figma.selectedInstance;

const text = instance.getString('text');
const variant = instance.getEnum('variant', { standard: 'standard', dot: 'dot' });
const color = instance.getEnum('color', {
  error: 'error',
  errorInverse: 'errorInverse',
  errorPersist: 'errorPersist',
  brand: 'brand',
  brandInverse: 'brandInverse',
});
const background = instance.getEnum('background', {
  secondary: 'secondary',
  tertiary: 'tertiary',
  none: 'none',
  primaryInverse: 'primaryInverse',
  canvasInverse: 'canvasInverse',
  primary: 'primary',
  canvas: 'canvas',
});

// NOTE: Badge.tsx does not exist yet. Prop names mirror the Figma properties (as in Button.figma.ts)
// and must be verified against the Badge props interface once the component is implemented.
// The `dot` variant renders no text, so the content is only emitted for `standard`.

export default {
  example: figma.code`<Badge
  variant="${variant}"
  color="${color}"
  background="${background}"
>
  ${variant === 'standard' ? text : undefined}
</Badge>`,
  imports: ['import { Badge } from "@hcl-software/enchanted-react-components"'],
  id: 'badge',
};
