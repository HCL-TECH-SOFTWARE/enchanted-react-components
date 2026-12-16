// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=29682-52370
// source=src/components/Toolbar/Toolbar.tsx
// component=Toolbar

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

// Omitted on purpose: the `items` slot has no Figma property name, so it is the `children` of the
// code component. Its nested instances (ToggleButtonGroup, Divider, Button) are mapped on their own.

import figma from 'figma';

const instance = figma.selectedInstance;

// VARIANT properties (every option listed)
const size = instance.getEnum('size', {
  medium: 'medium',
  small: 'small',
});

export default {
  example: figma.code`<Toolbar size="${size}" aria-label="Toolbar">
  <ToolbarButton render={<Button variant="text" color="neutral" size="${size}">Label</Button>} />
  <ToolbarSeparator />
  <ToolbarButton render={<Button variant="text" color="neutral" size="${size}">Label</Button>} />
</Toolbar>`,
  imports: ['import { Toolbar, ToolbarButton, ToolbarSeparator, Button } from "@hcl-software/enchanted-react-components"'],
  id: 'toolbar',
};
