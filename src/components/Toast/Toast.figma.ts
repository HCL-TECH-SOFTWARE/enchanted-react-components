// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1519-114494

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
const type = instance.getEnum('type', {
  warning: 'warning',
  info: 'info',
  error: 'error',
  success: 'success',
});

// TEXT and BOOLEAN: the Figma property names are as reported by Figma MCP.
const message = instance.getString('message');
const showButton = instance.getBoolean('showButton');
const showClose = instance.getBoolean('showClose');

// A toast is created from code, so the Figma properties become the options of `toast.add`.
// `showButton` becomes `actionLabel`: the button shows only when a label is set.
export default {
  example: figma.code`const toast = useToast()

toast.add({
  type: "${type}",
  message: "${message}",
  actionLabel: ${showButton} ? "Button" : undefined,
  showClose: ${showClose},
})`,
  imports: ['import { useToast } from "@hcl-software/enchanted-react-components"'],
  id: 'toast',
};
