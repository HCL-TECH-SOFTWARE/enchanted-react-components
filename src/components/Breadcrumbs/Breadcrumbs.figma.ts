// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30809-6436
// source=src/components/Breadcrumbs/Breadcrumbs.tsx
// component=Breadcrumbs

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
// - `showOverflow` (BOOLEAN): derived. The trail collapses its middle levels when it has more than
//   `maxItems` entries, so there is no prop to force it.
// - `root` and `items`: the entries are all `children`; the first is the root and the last the current page.
import figma from 'figma';

export default {
  example: figma.code`<Breadcrumbs>
  <Breadcrumb href="/">Home</Breadcrumb>
  <Breadcrumb href="/category">Category</Breadcrumb>
  <Breadcrumb>Subcategory</Breadcrumb>
</Breadcrumbs>`,
  imports: ['import { Breadcrumb, Breadcrumbs } from "@hcl-software/enchanted-react-components"'],
  id: 'breadcrumbs',
};
