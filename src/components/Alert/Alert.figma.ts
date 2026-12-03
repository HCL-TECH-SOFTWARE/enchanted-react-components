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

// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1326-452192
// source=src/components/Alert/Alert.tsx
// component=Alert
import figma from 'figma';

const instance = figma.selectedInstance;

const title = instance.getString('title');
const showTitle = instance.getBoolean('showTitle');
const message = instance.getString('message');
const showMessage = instance.getBoolean('showMessage');
const showClose = instance.getBoolean('showClose');
const variant = instance.getEnum('variant', { contained: 'contained', outlined: 'outlined' });
const type = instance.getEnum('type', {
  warning: 'warning',
  success: 'success',
  error: 'error',
  info: 'info',
  neutral: 'neutral',
});

// NOTE: Alert.tsx does not exist yet. Prop names mirror the Figma properties (as in Badge.figma.ts)
// and must be verified against the Alert props interface once the component is implemented.
// The status icon (Warning--alt, Checkmark--outline, Warning, Information) is derived from `type`
// and the close button is a fixed Button instance, so neither is mapped as a nested instance.

export default {
  example: figma.code`<Alert
  variant="${variant}"
  type="${type}"
  title={${showTitle ? title : undefined}}
  onClose={${showClose ? '() => {}' : undefined}}
>
  ${showMessage ? message : undefined}
</Alert>`,
  imports: ['import { Alert } from "@hcl-software/enchanted-react-components"'],
  id: 'alert',
};
