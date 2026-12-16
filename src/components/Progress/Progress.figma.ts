// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=14455-162382
// source=src/components/Progress/Progress.tsx
// component=Progress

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

// `value` (the sample text, "25%") is not mapped: the text comes from the numeric `value` prop, which has no
// Figma property.
import figma from 'figma';

const instance = figma.selectedInstance;

const size = instance.getEnum('size', {
  small: 'small',
  medium: 'medium',
  large: 'large',
  extraLarge: 'extraLarge',
});
const inverse = instance.getEnum('inverse', { False: false, True: true });
const showValue = instance.getBoolean('showValue');

export default {
  example: figma.code`<Progress
  size="${size}"
  inverse={${inverse}}
  showValue={${showValue}}
  value={25}
  aria-label="Progress"
/>`,
  imports: ['import { Progress } from "@hcl-software/enchanted-react-components"'],
  id: 'progress',
};
