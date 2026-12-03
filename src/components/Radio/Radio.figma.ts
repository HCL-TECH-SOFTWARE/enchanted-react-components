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

// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1390-23009
// source=src/components/Radio/Radio.tsx
// component=Radio
// Unmapped Figma properties:
// - `state` (default, hover, focus, active): interaction states are CSS, not props.
// - `checked`: set by the parent RadioGroup through `value` or `defaultValue`, not by a Radio prop.
// - `disabled`: Base UI's own boolean `disabled` prop, mapped below.
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('label')
const showLabel = instance.getBoolean('showLabel')
const helperText = instance.getString('helperText')
const showHelperText = instance.getBoolean('showHelperText')
const invalid = instance.getEnum('invalid', {
  False: false,
  True: true,
})
const disablePadding = instance.getEnum('disablePadding', {
  False: false,
  True: true,
})
const disabled = instance.getEnum('disabled', {
  False: false,
  True: true,
})

export default {
  example: figma.code`<Radio value="value" label="${label}" showLabel={${showLabel}} helperText="${helperText}" showHelperText={${showHelperText}} invalid={${invalid}} disablePadding={${disablePadding}} disabled={${disabled}} />`,
  imports: ['import { Radio } from "@hcl-software/enchanted-react-components"'],
  id: 'radio',
}
