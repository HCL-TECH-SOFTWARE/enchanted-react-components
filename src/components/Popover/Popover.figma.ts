// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=8909-103485
// source=src/components/Popover/Popover.tsx
// component=Popover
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

// VARIANT: every Figma option is mapped explicitly.
const side = instance.getEnum('side', {
  bottom: 'bottom',
  top: 'top',
  left: 'left',
  right: 'right',
})
const align = instance.getEnum('align', {
  start: 'start',
  center: 'center',
  end: 'end',
})
const inverse = instance.getEnum('inverse', {
  False: false,
  True: true,
})

// BOOLEAN: the Figma property names are as reported by Figma MCP.
const showArrow = instance.getBoolean('showArrow')
const showClose = instance.getBoolean('showClose')

// The `content` SLOT is freeform composition and is rendered as the Popover children below.

// TEXT layers (not component properties): read through the descendant text layers.
// The `step`, `backButton` and `nextButton` layers belong to the tour-style example content and
// are intentionally not mapped; they are composed by the consumer inside `content`.
const title = instance.findText('title').textContent
const description = instance.findText('description').textContent

export default {
  example: figma.code`<Popover
  open={open}
  onOpenChange={setOpen}
  side="${side}"
  align="${align}"
  inverse={${inverse}}
  showArrow={${showArrow}}
  showClose={${showClose}}
  title="${title}"
>
  ${description}
</Popover>`,
  imports: ['import { Popover } from "@hcl-software/enchanted-react-components"'],
  id: 'popover',
}
