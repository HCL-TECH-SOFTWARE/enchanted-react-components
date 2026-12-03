// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1339-468095
// source=src/components/Switch/Switch.tsx
// component=Switch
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

import figma from 'figma'

const instance = figma.selectedInstance

// BOOLEAN / TEXT properties
const showLabel = instance.getBoolean('showLabel')
const label = instance.getString('label')
const showHelperText = instance.getBoolean('showHelperText')
const helperText = instance.getString('helperText')

// VARIANT properties (every option listed). The `state` variant
// (default/hover/focus/active) is intentionally omitted: interaction states
// are CSS, not props.
const checked = instance.getEnum('checked', {
  False: false,
  True: true,
})
const disabled = instance.getEnum('disabled', {
  False: false,
  True: true,
})
const inverse = instance.getEnum('inverse', {
  False: false,
  True: true,
})

export default {
  example: figma.code`<Switch
  checked={${checked}}
  disabled={${disabled}}
  inverse={${inverse}}
  ${showLabel ? figma.code`label="${label}"` : ''}
  ${showHelperText ? figma.code`helperText="${helperText}"` : ''}
/>`,
  imports: ['import { Switch } from "@hcl-software/enchanted-react-components"'],
  id: 'switch',
  metadata: { nestable: true },
}
