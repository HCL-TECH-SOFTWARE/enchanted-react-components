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
import { Link, LinkColor, LinkUnderline } from './Link';
import { Direction, ThemeMode } from '../../theme/ThemeProvider';

/**
 * Values of an `as const` object. Storybook's docgen plugin adds `displayName` (a string) and
 * `__docgenInfo` (an object) to these exports, and `Object.values` would return both as extra values.
 */
const values = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

/** Lays links out in a wrapping row with space between them. */
const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'calc(var(--padding-sm) * 3)' } as const;

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Navigation/Link',
  component: Link,
  tags: ['autodocs'],
  args: { href: '#', children: 'Link' },
  argTypes: {
    color: { control: 'select', options: values(LinkColor) },
    underline: { control: 'select', options: values(LinkUnderline) },
    // The link element and its slot are structured data, which has no useful control.
    render: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ fontFamily: 'var(--font-family)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Link>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A brand-colored, underlined link. Start here: every other story changes one thing about it. Hover,
 * Tab to it, or press it to see the other looks.
 */
export const Default: Story = {};

/**
 * `brand` for standalone links. `neutral` and `neutralSecondary` match the text around them at rest
 * (body text, lists, metadata) and switch to the brand colors on hover, focus and active, so the link
 * is still recognizable. Figma `color`.
 */
export const Colors: Story = {
  render: (args) => (
    <div style={row}>
      {values(LinkColor).map((color) => (
        <Link key={color} {...args} color={color}>
          {color}
        </Link>
      ))}
    </div>
  ),
};

/**
 * `always` for any link inside running text, as color alone is not enough (WCAG 1.4.1). `hover` only
 * where the context makes the link obvious, such as standalone links, navigation lists and table
 * cells. Figma `underline`.
 */
export const Underlines: Story = {
  render: (args) => (
    <div style={row}>
      {values(LinkUnderline).map((underline) => (
        <Link key={underline} {...args} underline={underline}>
          {underline}
        </Link>
      ))}
    </div>
  ),
};

/**
 * `external` opens the link in a new tab with `rel="noopener noreferrer"`, shows the launch icon, and
 * adds visually hidden text that says so for screen readers. Figma `external`.
 */
export const External: Story = { args: { external: true, href: 'https://example.com' } };

/**
 * A link has no native disabled state, so `disabled` renders it without `href` and with
 * `aria-disabled`. Prefer plain text where the user cannot follow the link. Figma `disabled`.
 */
export const Disabled: Story = { args: { disabled: true } };

/**
 * Inside running text a link inherits the font of the text around it. Use `underline="always"` and,
 * where the text is not brand colored, `neutral` so the link blends in at rest.
 */
export const InText: Story = {
  args: { color: LinkColor.Neutral },
  render: (args) => (
    <p style={{ maxInlineSize: 'calc(var(--padding-md) * 30)', margin: 0 }}>
      Read the <Link {...args}>installation guide</Link> before you start, or jump to the{' '}
      <Link {...args}>release notes</Link> to see what changed.
    </p>
  ),
};

const AllVariantsGrid = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-sm) * 3)' }}>
    {[false, true].map((inverse) => (
      <div
        key={String(inverse)}
        style={{
          display: 'grid',
          gridTemplateColumns: 'max-content repeat(4, max-content)',
          alignItems: 'center',
          gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 4)',
          padding: 'calc(var(--padding-sm) * 2)',
          // The inverse links sit on the inverse surface, as in Figma.
          background: inverse ? 'var(--color-background-primary-inverse)' : undefined,
          color: inverse ? 'var(--color-text-primary-inverse-persist)' : undefined,
        }}
      >
        <span />
        <strong>Link</strong>
        <strong>External</strong>
        <strong>Disabled</strong>
        <strong>Underline on hover</strong>
        {values(LinkColor).map((color) => (
          <Fragment key={color}>
            <span>{color}</span>
            <Link href="#" color={color} inverse={inverse}>
              Link
            </Link>
            <Link href="https://example.com" color={color} inverse={inverse} external>
              Link
            </Link>
            <Link href="#" color={color} inverse={inverse} disabled>
              Link
            </Link>
            <Link href="#" color={color} inverse={inverse} underline={LinkUnderline.Hover}>
              Link
            </Link>
          </Fragment>
        ))}
      </div>
    ))}
  </div>
);

/**
 * Every color, underline, external and disabled configuration, on the normal and the inverse surface,
 * in the light theme, for visual regression review. Not documentation: learn from the stories above.
 * Hover, focus, active and visited are checked by hand.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: () => <AllVariantsGrid />,
};

/**
 * Every color, underline, external and disabled configuration, on the normal and the inverse surface,
 * in the dark theme, for visual regression review. Not documentation: learn from the stories above.
 * Hover, focus, active and visited are checked by hand.
 */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: () => <AllVariantsGrid />,
};

/**
 * Every color, underline, external and disabled configuration, on the normal and the inverse surface,
 * in the light theme, for visual regression review. Not documentation: learn from the stories above.
 * Hover, focus, active and visited are checked by hand. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: () => <AllVariantsGrid />,
};

/**
 * Every color, underline, external and disabled configuration, on the normal and the inverse surface,
 * in the dark theme, for visual regression review. Not documentation: learn from the stories above.
 * Hover, focus, active and visited are checked by hand. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: () => <AllVariantsGrid />,
};
