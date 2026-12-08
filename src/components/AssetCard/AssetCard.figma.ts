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
const showCheckbox = instance.getBoolean('showCheckbox');
const showFavoriteToggle = instance.getBoolean('showFavoriteToggle');
const showMenuButton = instance.getBoolean('showMenuButton');
const showPreview = instance.getBoolean('showPreview');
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

// Figma `showCheckbox`, `showFavoriteToggle` map to booleans. `showDescription`, `showPreview`,
// `showMenuButton`, `showLockNotice` and `showTime` map to the presence of `description`, `preview`,
// `menuItems`, `lockedBy` and `time`. The `checkbox`, `favoriteToggle` and `menuButton` children are
// rendered by AssetCard itself, so they are not resolved here. `preview` is the exposed Avatar.
// Figma `state` (default, hover, focus, active) is CSS, not a prop.
// Do not publish this mapping until the component API is reviewed.

export default {
  example: figma.code`<AssetCard
  variant="${variant}"
  titlePosition="${titlePosition}"
  title="${title}"
  description={${showDescription ? description : undefined}}
  selected={${selected}}
  disabled={${disabled}}
  showCheckbox={${showCheckbox}}
  showFavoriteToggle={${showFavoriteToggle}}
  menuItems={${showMenuButton ? '<MenuItem>…</MenuItem>' : undefined}}
  preview={${showPreview ? '<Avatar size="thumbnail" />' : undefined}}
  lockedBy={${showLockNotice ? username : undefined}}
  time={${showTime ? time : undefined}}
  timeIcon={${showTime ? timeIcon : undefined}}
/>`,
  imports: ['import { AssetCard } from "@hcl-software/enchanted-react-components"'],
  id: 'asset-card',
};
