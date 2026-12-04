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

// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1578-151205
// source=src/components/PresenceBadge/PresenceBadge.tsx
// component=PresenceBadge
import figma from 'figma';

const instance = figma.selectedInstance;

const status = instance.getEnum('status', {
  available: 'available',
  inMeeting: 'inMeeting',
  doNotDisturb: 'doNotDisturb',
  appearOffline: 'appearOffline',
  away: 'away',
});
const background = instance.getEnum('background', {
  none: 'none',
  secondary: 'secondary',
  tertiary: 'tertiary',
  canvas: 'canvas',
  primary: 'primary',
  primaryInverse: 'primaryInverse',
  canvasInverse: 'canvasInverse',
});

// NOTE: PresenceBadge.tsx does not exist yet. Prop names mirror the Figma properties (as in
// Badge.figma.ts) and must be verified against the PresenceBadge props interface once the
// component is implemented.

export default {
  example: figma.code`<PresenceBadge status="${status}" background="${background}" />`,
  imports: ['import { PresenceBadge } from "@hcl-software/enchanted-react-components"'],
  id: 'presence-badge',
};
