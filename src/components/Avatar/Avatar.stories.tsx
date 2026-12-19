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

import { Fragment } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import DocumentIcon from '@hcl-software/enchanted-icons-react/carbon/es/document';
import { Avatar, AvatarColor, AvatarEmphasis, AvatarSize, AvatarVariant } from './Avatar';
import { PresenceBadgeBackground, PresenceBadgeStatus } from '../PresenceBadge';
import { Direction, ThemeMode } from '../../theme/ThemeProvider';

/**
 * Extract values from const objects while filtering out Storybook's injected metadata
 * (`displayName` and `__docgenInfo`).
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Data display/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    badgeStatus: { control: 'select', options: getEnumValues(PresenceBadgeStatus) },
    badgeBackground: { control: 'select', options: getEnumValues(PresenceBadgeBackground) },
    variant: { control: 'select', options: getEnumValues(AvatarVariant) },
    size: { control: 'select', options: getEnumValues(AvatarSize) },
    color: { control: 'select', options: getEnumValues(AvatarColor) },
    emphasis: { control: 'select', options: getEnumValues(AvatarEmphasis) },
    icon: { control: false },
  },
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A circular, subtle avatar with the default user icon. Start here: it stands for a person with no image. */
export const Default: Story = {};

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'calc(var(--padding-sm) * 2)' } as const;

// A fixed, local image so the stories need no network and render the same on every run.
const SAMPLE_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fa7fe"/><stop offset="1" stop-color="#c094fe"/></linearGradient></defs><rect width="120" height="120" fill="url(#g)"/></svg>',
  );

/** `circular` for people, `rounded` for assets such as files and content types. */
export const Variants: Story = {
  render: (args) => (
    <div style={row}>
      {getEnumValues(AvatarVariant).map((variant) => (
        <Avatar key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
};

/** Absolute pixel sizes from 16px to 72px, plus `thumbnail`, the 240 × 188px placeholder for asset previews. */
export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      {getEnumValues(AvatarSize).map((size) => (
        <Avatar key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

/** Eleven colors. Use `default` (grey) unless the color carries meaning, such as a content type. */
export const Colors: Story = {
  render: (args) => (
    <div style={row}>
      {getEnumValues(AvatarColor).map((color) => (
        <Avatar key={color} {...args} color={color}>
          AB
        </Avatar>
      ))}
    </div>
  ),
};

/** `subtle` is a light background with a dark icon or letters, `bold` a solid one with white. */
export const Emphasis: Story = {
  render: (args) => (
    <div style={row}>
      {getEnumValues(AvatarEmphasis).map((emphasis) => (
        <Avatar key={emphasis} {...args} emphasis={emphasis} color={AvatarColor.Blue}>
          AB
        </Avatar>
      ))}
    </div>
  ),
};

/** Use letters, usually initials, when a person has no photo. Keep to one or two letters. */
export const WithLetters: Story = { args: { children: 'AB' } };

/** Use `icon` to show what an asset is, such as a document. Pair a `rounded` avatar with the color of its content type. */
export const WithIcon: Story = {
  args: { icon: <DocumentIcon />, variant: AvatarVariant.Rounded, color: AvatarColor.Blue },
};

/** Use `src` for a photo or preview. The letters or the icon show while it loads and if it fails. */
export const WithImage: Story = { args: { src: SAMPLE_IMAGE, alt: 'Sample', size: AvatarSize.Size56 } };

/** Turn `border` off for an avatar on a surface that already separates it. A `bold` avatar has no border either way. */
export const WithoutBorder: Story = { args: { border: false } };

/** Use `showBadge` to add a presence badge to a circular avatar from 24px to 72px, `badgeStatus` to pick its status and `badgeBackground` to match its ring to the surface. */
export const WithBadge: Story = { args: { showBadge: true, children: 'AB' } };

const matrix = (args: Story['args']) => {
  const sizes = getEnumValues(AvatarSize).filter((size) => size !== AvatarSize.Thumbnail);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-sm) * 4)' }}>
      {getEnumValues(AvatarVariant).flatMap((variant) =>
        getEnumValues(AvatarEmphasis).map((emphasis) => (
          <div
            key={`${variant}-${emphasis}`}
            style={{
              display: 'grid',
              gridTemplateColumns: `max-content repeat(${sizes.length}, max-content)`,
              alignItems: 'center',
              justifyItems: 'start',
              gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)',
            }}
          >
            <strong>{`${variant} / ${emphasis}`}</strong>
            {sizes.map((size) => (
              <span key={size}>{size}</span>
            ))}
            {getEnumValues(AvatarColor).map((color) => (
              <Fragment key={color}>
                <span>{color}</span>
                {sizes.map((size) => (
                  <Avatar
                    key={size}
                    {...args}
                    variant={variant}
                    emphasis={emphasis}
                    color={color}
                    size={size}
                    showBadge={variant === AvatarVariant.Circular}
                  />
                ))}
              </Fragment>
            ))}
          </div>
        )),
      )}
    </div>
  );
};

/**
 * Every variant, emphasis, color and size (the thumbnail excepted) with a badge on circular avatars,
 * in the light theme, for visual regression review. Not documentation: learn from the axis stories above.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: (args) => matrix(args),
};

/**
 * Every variant, emphasis, color and size (the thumbnail excepted) with a badge on circular avatars,
 * in the dark theme, for visual regression review. Not documentation: learn from the axis stories above.
 */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: (args) => matrix(args),
};

/**
 * Every variant, emphasis, color and size (the thumbnail excepted) with a badge on circular avatars,
 * in the light theme, for visual regression review. Not documentation: learn from the axis stories above. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: (args) => matrix(args),
};

/**
 * Every variant, emphasis, color and size (the thumbnail excepted) with a badge on circular avatars,
 * in the dark theme, for visual regression review. Not documentation: learn from the axis stories above. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: (args) => matrix(args),
};
