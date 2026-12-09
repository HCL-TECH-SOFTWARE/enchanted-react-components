// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1338-465763
// source=src/components/Button/Button.tsx
// component=Button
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

const orientation = instance.getEnum('orientation', { horizontal: 'horizontal', vertical: 'vertical' });
const showDivider = instance.getBoolean('showDivider');
// The `tabs` SLOT is freeform composition and maps to the Tabs children, which are Tab elements (not
// shown in the snippet).

export default {
  example: figma.code`<Tabs
  orientation="${orientation}"
  showDivider={${showDivider}}
>
  {/* Tab elements */}
</Tabs>`,
  imports: ['import { Tabs } from "@hcl-software/enchanted-react-components"'],
  id: 'tabs',
};
