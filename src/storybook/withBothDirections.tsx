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

import type { CSSProperties, ReactNode } from 'react';
import type { Decorator } from '@storybook/react-vite';
import { Direction, ShadowRootType, ThemeMode, ThemeProvider } from '../theme/ThemeProvider';
import { customOverridesStyle } from './customOverridesStyle';

const stack: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-sm) * 4)' };

const caption: CSSProperties = {
  margin: 0,
  paddingBlockEnd: 'calc(var(--padding-sm) * 2)',
  fontFamily: 'var(--font-family)',
  color: 'var(--color-text-primary)',
};

/** One labelled copy of the story. */
const Section = ({ label, children }: { label: string; children: ReactNode }) => (
  <section>
    <p style={caption}>{label}</p>
    {children}
  </section>
);

/**
 * Story decorator for the `AllVariants-Light` and `AllVariants-Dark` matrices. It renders the story
 * twice, one under the other, each copy in its own `ThemeProvider`: first left-to-right, then
 * right-to-left, in the theme, shadow root type and overrides the toolbar sets. Both copies are
 * captured by one Chromatic snapshot, so a text-direction regression shows up beside its
 * left-to-right twin.
 *
 * The global decorator in `.storybook/preview.tsx` skips its own `ThemeProvider` for stories that set
 * `parameters.bothDirections`, so use the {@link bothDirections} bundle, not this decorator alone.
 */
export const withBothDirections: Decorator = (Story, context) => {
  const mode = context.globals.theme as ThemeMode;
  const shadowRootType = context.globals.shadowRootType as ShadowRootType;
  const style = customOverridesStyle(context.globals.customOverrides);
  return (
    <div style={stack}>
      <ThemeProvider mode={mode} direction={Direction.Ltr} shadowRootType={shadowRootType} style={style}>
        <Section label="LTR">
          <Story />
        </Section>
      </ThemeProvider>
      <ThemeProvider mode={mode} direction={Direction.Rtl} shadowRootType={shadowRootType} style={style}>
        <Section label="RTL">
          <Story />
        </Section>
      </ThemeProvider>
    </div>
  );
};

/**
 * Spread into the `AllVariants-Light` and `AllVariants-Dark` stories. Adds {@link withBothDirections},
 * tells the global decorator not to wrap the story in a second `ThemeProvider`, and hides the
 * Direction toolbar item, because the story always shows both directions. Use it on the story, never
 * on the meta, and do not set `dir` or `direction` in the story.
 *
 * @example
 * ```tsx
 * export const AllVariantsLight: Story = {
 *   ...bothDirections,
 *   globals: { theme: ThemeMode.Light },
 *   render: renderAllVariants,
 * };
 * ```
 */
export const bothDirections = {
  decorators: [withBothDirections],
  parameters: { bothDirections: true, toolbar: { direction: { hidden: true } } },
};
