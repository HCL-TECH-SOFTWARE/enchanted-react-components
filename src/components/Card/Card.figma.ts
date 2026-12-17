// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=31176-3889
// source=src/components/Card/Card.tsx
// component=Card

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

// VARIANT: every Figma option is mapped explicitly.
const size = instance.getEnum('size', { sm: 'sm', md: 'md', lg: 'lg' });
const selected = instance.getEnum('selected', { False: false, True: true });
const disabled = instance.getEnum('disabled', { False: false, True: true });

// TEXT and BOOLEAN: the Figma property names are as reported by Figma MCP.
const title = instance.getString('title');
const description = instance.getString('description');
const showDescription = instance.getBoolean('showDescription');
const showHeader = instance.getBoolean('showHeader');
const showCheckbox = instance.getBoolean('showCheckbox');
const showRadio = instance.getBoolean('showRadio');
const showAvatar = instance.getBoolean('showAvatar');
const showIcon = instance.getBoolean('showIcon');
const showHeaderActions = instance.getBoolean('showHeaderActions');
const showContent = instance.getBoolean('showContent');
const showFooter = instance.getBoolean('showFooter');
const showFooterActions = instance.getBoolean('showFooterActions');

// Figma `showDescription`, `showIcon`, `showAvatar`, `showHeaderActions`, `showContent`, `showFooter`
// and `showFooterActions` map to the presence of `description`, `icon`, `avatar`, `headerActions`,
// `children` and `footerActions` (the footer holds only the footer actions, so both footer booleans
// map to `footerActions`). The `icon`, `headerActions`, `content` and `footerActions` slots hold
// placeholder content in Figma, so the example shows placeholders. Figma `state` (default, hover,
// focus, active) is CSS, not a prop. `value` is code-only: a radio card needs it inside its RadioGroup.
// Do not publish this mapping: publishing to Figma is not allowed in this phase.

export default {
  example: figma.code`<Card
  size="${size}"
  title="${title}"
  description={${showDescription ? description : undefined}}
  showHeader={${showHeader}}
  showCheckbox={${showCheckbox}}
  showRadio={${showRadio}}
  selected={${selected}}
  disabled={${disabled}}
  avatar={${showAvatar ? '{ children: "UN" }' : undefined}}
  icon={${showIcon ? '<Icon aria-hidden />' : undefined}}
  headerActions={${showHeaderActions ? '<Button variant="text" color="neutral" iconButton icon={<Icon />} aria-label="Action" />' : undefined}}
  footerActions={${showFooter && showFooterActions ? '<><Button variant="outlined" color="neutral">Secondary</Button><Button>Primary</Button></>' : undefined}}
>
  ${showContent ? 'Content' : ''}
</Card>`,
  imports: ['import { Card } from "@hcl-software/enchanted-react-components"'],
  id: 'card',
};
