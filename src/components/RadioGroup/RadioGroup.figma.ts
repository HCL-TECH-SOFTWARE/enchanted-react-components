// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=3297-34868
// source=src/components/RadioGroup/RadioGroup.tsx
// component=RadioGroup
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

// Unmapped Figma properties:
// - `FormLabel` `required`, `showHelpIcon`, `showActionButton`, `helperText`, `showHelperText`, `showErrorIcon`,
//   `state` and `inverse`: FormLabel is not implemented yet. The error icon follows `invalid`.
// - `radioGroup` (slot, one per variant): mapped to the children.
import figma from 'figma'

const instance = figma.selectedInstance
const formLabel = instance.findInstance('FormLabel')
const label = formLabel.type === 'INSTANCE' ? formLabel.getString('label') : ''
const showLabel = instance.getBoolean('showLabel')
const helperText = instance.getString('helperText')
const showHelperText = instance.getBoolean('showHelperText')
const errorMessage = instance.getString('errorMessage')
const showErrorMessage = instance.getBoolean('showErrorMessage')
const disabled = instance.getEnum('disabled', {
  False: false,
  True: true,
})
const invalid = instance.getEnum('invalid', {
  False: false,
  True: true,
})
const orientation = instance.getEnum('orientation', {
  vertical: 'vertical',
  horizontal: 'horizontal',
})

export default {
  example: figma.code`<RadioGroup label="${label}" showLabel={${showLabel}} helperText="${helperText}" showHelperText={${showHelperText}} errorMessage="${errorMessage}" showErrorMessage={${showErrorMessage}} disabled={${disabled}} invalid={${invalid}} orientation="${orientation}">
  <Radio value="a" label="Label" />
  <Radio value="b" label="Label" />
</RadioGroup>`,
  imports: ['import { RadioGroup, Radio } from "@hcl-software/enchanted-react-components"'],
  id: 'radio-group',
}
