// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30159-160220
// source=src/components/ListSubheader/ListSubheader.tsx
// component=ListSubheader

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

// Omitted on purpose: the "Subheader label" text has no Figma property, so it is the `children` of
// the code component.

import figma from 'figma';

const instance = figma.selectedInstance;

// VARIANT properties (every option listed)
const size = instance.getEnum('size', {
  medium: 'medium',
  small: 'small',
});

export default {
  example: figma.code`<ListSubheader size="${size}">Subheader label</ListSubheader>`,
  imports: ['import { ListSubheader } from "@hcl-software/enchanted-react-components"'],
  id: 'list-subheader',
  metadata: { nestable: true },
};
