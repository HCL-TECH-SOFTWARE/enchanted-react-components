// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=3325-36787
// source=src/components/ProgressListItem/ProgressListItem.tsx
// component=ProgressListItem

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
// - `state` (default, hover, focus, active): interaction states are CSS (:hover, :focus-visible, :active).
// - `size` (TEXT, the file size): mapped to `fileSize`, because `size` reads as a control size in the library.
// - `statusText`: has no Figma property; each status has its own default text, shown through `statusText`.
// - `actionButton` is not a property: `onAction` shows it, because a button without a handler does nothing.
// - the thumbnail image is data, so it is the `thumbnailSrc` prop and not a design value.
import figma from 'figma';

const instance = figma.selectedInstance;

const status = instance.getEnum('status', {
  processing: 'processing',
  pending: 'pending',
  success: 'success',
  error: 'error',
});
const fileName = instance.getString('fileName');
const size = instance.getString('size');
const showSize = instance.getBoolean('showSize');
const showDivider = instance.getBoolean('showDivider');

export default {
  example: figma.code`<ProgressListItem
  status="${status}"
  fileName="${fileName}"
  fileSize="${size}"
  showSize={${showSize}}
  showDivider={${showDivider}}
/>`,
  imports: ['import { ProgressListItem } from "@hcl-software/enchanted-react-components"'],
  id: 'progress-list-item',
};
