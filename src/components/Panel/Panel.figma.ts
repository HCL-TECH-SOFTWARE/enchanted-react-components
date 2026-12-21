// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1509-110864
// source=src/components/Panel/Panel.tsx
// component=Panel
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
const size = instance.getEnum('size', {
  medium: 'medium',
  small: 'small',
})
const placement = instance.getEnum('placement', {
  start: 'start',
  end: 'end',
})
const surface = instance.getEnum('surface', {
  canvas: 'canvas',
  primary: 'primary',
})
const resizable = instance.getEnum('resizable', {
  False: false,
  True: true,
})
const disablePadding = instance.getEnum('disablePadding', {
  False: false,
  True: true,
})

// TEXT, BOOLEAN and INSTANCE_SWAP: the Figma property names are as reported by Figma MCP.
const title = instance.getString('title')
const showHeader = instance.getBoolean('showHeader')
const showBackButton = instance.getBoolean('showBackButton')
const showIcon = instance.getBoolean('showIcon')
const showHelp = instance.getBoolean('showHelp')
const showHeaderActions = instance.getBoolean('showHeaderActions')
const showFooter = instance.getBoolean('showFooter')
const showDivider = instance.getBoolean('showDivider')
const showHeaderDivider = instance.getBoolean('showHeaderDivider')
const showTabs = instance.getBoolean('showTabs')

// Not mapped: the content, footer, headerActions, icon and tabs slots are passed as React children and
// props in code, so the example shows placeholder content. showClose is a code-only prop (Figma
// always shows the close button), and the label props exist only so the labels can be translated.

export default {
  example: figma.code`<Panel
  size="${size}"
  placement="${placement}"
  surface="${surface}"
  resizable={${resizable}}
  disablePadding={${disablePadding}}
  title="${title}"
  showHeader={${showHeader}}
  showBackButton={${showBackButton}}
  showIcon={${showIcon}}
  showHelp={${showHelp}}
  showHeaderActions={${showHeaderActions}}
  showFooter={${showFooter}}
  showDivider={${showDivider}}
  showHeaderDivider={${showHeaderDivider}}
  showTabs={${showTabs}}
>
  Content
</Panel>`,
  imports: ['import { Panel } from "@hcl-software/enchanted-react-components"'],
  id: 'panel',
}
