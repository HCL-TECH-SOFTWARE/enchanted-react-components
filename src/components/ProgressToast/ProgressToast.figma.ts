// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=3325-42432
// source=src/components/ProgressToast/ProgressToast.tsx
// component=ProgressToast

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
// - `showScrollBar`: the list scrolls natively when it is taller than the area, so the bar is not a prop.
// - `pauseButton`, `expandButton`, `cancelAllButton`: Figma instances of Button. They become the
//   `pauseLabel`, `expandLabel` and `cancelAllLabel` props and the `onPause`, `onExpandedChange` and
//   `onCancelAll` callbacks.
// - `expanded` is controlled in code, so a `onExpandedChange` is needed next to it.
import figma from 'figma';

const instance = figma.selectedInstance;

const status = instance.getEnum('status', {
  processing: 'processing',
  paused: 'paused',
  stopped: 'stopped',
  success: 'success',
  mixed: 'mixed',
  error: 'error',
});
const expanded = instance.getEnum('expanded', { True: true, False: false });
const title = instance.getString('title');
const totalFileSize = instance.getString('totalFileSize');
const durationLeft = instance.getString('durationLeft');
const showSubheader = instance.getBoolean('showSubheader');
const showPauseButton = instance.getBoolean('showPauseButton');
const showExpandButton = instance.getBoolean('showExpandButton');

export default {
  example: figma.code`<ProgressToast
  status="${status}"
  expanded={${expanded}}
  title="${title}"
  totalFileSize="${totalFileSize}"
  durationLeft="${durationLeft}"
  showSubheader={${showSubheader}}
  showPauseButton={${showPauseButton}}
  showExpandButton={${showExpandButton}}
>
  <ul>{/* ProgressListItem items */}</ul>
</ProgressToast>`,
  imports: ['import { ProgressToast } from "@hcl-software/enchanted-react-components"'],
  id: 'progress-toast',
};
