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

// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=23760-19030
// source=src/components/Tag/Tag.tsx
// component=Tag
import figma from 'figma';

const instance = figma.selectedInstance;

const text = instance.getString('text');
const icon = instance.getInstanceSwap('icon');
const showIcon = instance.getBoolean('showIcon');
const count = instance.getString('count');
const showCount = instance.getBoolean('showCount');
const type = instance.getEnum('type', {
  warning: 'warning',
  success: 'success',
  error: 'error',
  info: 'info',
  neutral: 'neutral',
  discovery: 'discovery',
});
const emphasis = instance.getEnum('emphasis', { subtle: 'subtle', bold: 'bold' });

export default {
  example: figma.code`<Tag
  type="${type}"
  emphasis="${emphasis}"
  icon={${showIcon ? icon : undefined}}
  count={${showCount ? count : undefined}}
>
  ${text}
</Tag>`,
  imports: ['import { Tag } from "@hcl-software/enchanted-react-components"'],
  id: 'tag',
};
