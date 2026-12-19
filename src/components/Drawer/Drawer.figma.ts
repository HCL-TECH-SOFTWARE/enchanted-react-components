// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30926-2592
// source=src/components/Drawer/Drawer.tsx
// component=Drawer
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
const placement = instance.getEnum('placement', {
  end: 'end',
  start: 'start',
})
const size = instance.getEnum('size', {
  small: 'small',
  medium: 'medium',
  large: 'large',
})
const disablePadding = instance.getEnum('disablePadding', {
  False: false,
  True: true,
})

// TEXT and BOOLEAN: the Figma property names are as reported by Figma MCP.
const title = instance.getString('title')
const description = instance.getString('description')
const showDescription = instance.getBoolean('showDescription')
const showIcon = instance.getBoolean('showIcon')
const showHelp = instance.getBoolean('showHelp')
const showHeaderActions = instance.getBoolean('showHeaderActions')
const showClose = instance.getBoolean('showClose')
const showBackButton = instance.getBoolean('showBackButton')
const showFooter = instance.getBoolean('showFooter')

// Not mapped: the content, footer and headerActions slots and the icon swap are passed as React
// children and props in code, so the example shows placeholder content. The label props exist only
// so the accessible names can be translated.

export default {
  example: figma.code`<Drawer
  open={open}
  onOpenChange={setOpen}
  placement="${placement}"
  size="${size}"
  disablePadding={${disablePadding}}
  title="${title}"
  description="${description}"
  showDescription={${showDescription}}
  showIcon={${showIcon}}
  showHelp={${showHelp}}
  showHeaderActions={${showHeaderActions}}
  showClose={${showClose}}
  showBackButton={${showBackButton}}
  showFooter={${showFooter}}
>
  Content
</Drawer>`,
  imports: ['import { Drawer } from "@hcl-software/enchanted-react-components"'],
  id: 'drawer',
}
