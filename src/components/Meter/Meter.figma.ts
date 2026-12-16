// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=22227-19577
// source=src/components/Meter/Meter.tsx
// component=Meter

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

const status = instance.getEnum('status', {
  default: 'default',
  critical: 'critical',
  noValue: 'noValue',
  warning: 'warning',
  success: 'success',
});
const showLabel = instance.getBoolean('showLabel');
const showValue = instance.getBoolean('showValue');
const showHelperText = instance.getBoolean('showHelperText');
const showTrack = instance.getBoolean('showTrack');
const valueLabel = instance.getString('value');
const helperText = instance.getString('helperText');

// The label text is not a property of Meter itself; it is exposed by the nested FormLabel instance.
const formLabel = instance.findInstance('FormLabel');
const label = formLabel && formLabel.type === 'INSTANCE' ? formLabel.getString('label') : undefined;

// The Figma `value` text is the `valueLabel` prop: `value` is the number Base UI uses to size the
// indicator and has no Figma property. The `label` prop is the text of the nested FormLabel.
// Optional parts are only emitted when their `show*` toggle is enabled in Figma.

export default {
  example: figma.code`<Meter
  status="${status}"
  ${showTrack ? '' : 'showTrack={false}'}
  ${showLabel ? figma.code`label="${label}"` : 'showLabel={false}'}
  ${showValue ? figma.code`valueLabel="${valueLabel}"` : ''}
  ${showHelperText ? figma.code`helperText="${helperText}"` : ''}
/>`,
  imports: ['import { Meter } from "@hcl-software/enchanted-react-components"'],
  id: 'meter',
};
