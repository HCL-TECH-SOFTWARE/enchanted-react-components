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

import type { Meta, StoryObj } from '@storybook/react-vite';
import WarningIcon from '@hcl-software/enchanted-icons-react/carbon/es/warning';
import { Tag, TagEmphasis, TagType } from './Tag';

const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  title: 'Components/Data Display/Tag',
  component: Tag,
  tags: ['autodocs'],
  args: { children: 'Tag', icon: <WarningIcon /> },
  argTypes: {
    type: { control: 'select', options: getEnumValues(TagType) },
    emphasis: { control: 'select', options: getEnumValues(TagEmphasis) },
    icon: { control: false },
  },
} satisfies Meta<typeof Tag>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A subtle warning tag with an icon and a short text. Start here: it is the default tag. */
export const Default: Story = {};
