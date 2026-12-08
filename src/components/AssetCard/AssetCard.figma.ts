// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30259-20092
// source=src/components/AssetCard/AssetCard.tsx
// component=AssetCard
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

const title = instance.getString('title');
const description = instance.getString('description');
const showDescription = instance.getBoolean('showDescription');
const showLockNotice = instance.getBoolean('showLockNotice');
const username = instance.getString('username');
const showTime = instance.getBoolean('showTime');
const time = instance.getString('time');
const timeIcon = instance.getInstanceSwap('timeIcon');
const titlePosition = instance.getEnum('titlePosition', { bottom: 'bottom', top: 'top' });
const variant = instance.getEnum('variant', {
  filled: 'filled',
  outlined: 'outlined',
  quiet: 'quiet',
});
const selected = instance.getEnum('selected', { False: false, True: true });
const disabled = instance.getEnum('disabled', { False: false, True: true });

// Nested, independently configurable children. They are only rendered when the matching
// `show*` property is enabled, and are resolved through their own templates.
const showCheckbox = instance.getBoolean('showCheckbox');
const showFavoriteToggle = instance.getBoolean('showFavoriteToggle');
const showMenuButton = instance.getBoolean('showMenuButton');
const showPreview = instance.getBoolean('showPreview');

const checkbox = instance.findInstance('checkbox');
const favoriteToggle = instance.findInstance('favoriteToggle');
const menuButton = instance.findInstance('menuButton');
const preview = instance.findInstance('preview');

let checkboxCode;
if (showCheckbox && checkbox && checkbox.type === 'INSTANCE') {
  checkboxCode = checkbox.executeTemplate().example;
}
let favoriteToggleCode;
if (showFavoriteToggle && favoriteToggle && favoriteToggle.type === 'INSTANCE') {
  favoriteToggleCode = favoriteToggle.executeTemplate().example;
}
let menuButtonCode;
if (showMenuButton && menuButton && menuButton.type === 'INSTANCE') {
  menuButtonCode = menuButton.executeTemplate().example;
}
let previewCode;
if (showPreview && preview && preview.type === 'INSTANCE') {
  previewCode = preview.executeTemplate().example;
}

// NOTE: AssetCard.tsx does not exist yet. Prop names mirror the Figma properties (as in
// Badge.figma.ts and Tag.figma.ts) and must be verified against the AssetCard props interface
// once the component is implemented. `state` (hover, focus, active) is a visual state in Figma
// and is normally driven by interaction, so it is not emitted as a prop.
// Do not publish this mapping until the component API is implemented and reviewed.

export default {
  example: figma.code`<AssetCard
  variant="${variant}"
  titlePosition="${titlePosition}"
  title="${title}"
  description={${showDescription ? description : undefined}}
  lockedBy={${showLockNotice ? username : undefined}}
  time={${showTime ? time : undefined}}
  timeIcon={${showTime ? timeIcon : undefined}}
  selected={${selected}}
  disabled={${disabled}}
  checkbox={${checkboxCode}}
  favoriteToggle={${favoriteToggleCode}}
  menuButton={${menuButtonCode}}
  preview={${previewCode}}
/>`,
  imports: ['import { AssetCard } from "@hcl-software/enchanted-react-components"'],
  id: 'asset-card',
};
