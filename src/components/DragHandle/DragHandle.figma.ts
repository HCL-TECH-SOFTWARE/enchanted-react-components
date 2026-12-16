// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=22344-21744
// source=src/components/DragHandle/DragHandle.tsx
// component=DragHandle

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

// Omitted on purpose: `state` (default, hover, focus, active) is CSS, not a prop. `min`, `max`, `value`,
// `step`, `panelSide` and `onValueChange` have no Figma property; they carry the resize behavior.
import figma from 'figma';

const instance = figma.selectedInstance;

const disabled = instance.getEnum('disabled', { False: false, True: true });

export default {
  example: figma.code`<DragHandle disabled={${disabled}} min={200} max={600} aria-label="Resize panel" />`,
  imports: ['import { DragHandle } from "@hcl-software/enchanted-react-components"'],
  id: 'drag-handle',
};
