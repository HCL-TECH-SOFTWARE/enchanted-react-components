// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1388-21353
// source=src/components/Breadcrumb/Breadcrumb.tsx
// component=Breadcrumb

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

// Not mapped, with the reason:
// - `state` (default, hover, focus, active): CSS states (:hover, :focus-visible, :active), as for Link.
// - `label` (TEXT): becomes `children`.
// - `href` and the link element: not Figma properties; the entry is a link, so it needs a destination.
import figma from 'figma';

const instance = figma.selectedInstance;

const current = instance.getBoolean('current');
const label = instance.getString('label');
const showLabel = instance.getBoolean('showLabel');
const showStartIcon = instance.getBoolean('showStartIcon');
const showSeparator = instance.getBoolean('showSeparator');

export default {
  example: figma.code`<Breadcrumb
  href="#"
  current={${current}}
  showLabel={${showLabel}}
  showStartIcon={${showStartIcon}}
  showSeparator={${showSeparator}}
>
  ${label}
</Breadcrumb>`,
  imports: ['import { Breadcrumb } from "@hcl-software/enchanted-react-components"'],
  id: 'breadcrumb',
};
