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
 * twice, one under the other: first as the toolbar sets it (left-to-right by default), then inside a
 * nested `ThemeProvider` with `direction={Direction.Rtl}`, in the same theme and style boundary. Both
 * copies are captured by one Chromatic snapshot, so a text-direction regression shows up beside its
 * left-to-right twin. Use it as a story-level decorator, never on the meta.
 *
 * @example
 * ```tsx
 * export const AllVariantsLight: Story = {
 *   decorators: [withBothDirections],
 *   globals: { theme: ThemeMode.Light },
 *   render: renderAllVariants,
 * };
 * ```
 */
export const withBothDirections: Decorator = (Story, context) => (
  <div style={stack}>
    <Section label="LTR">
      <Story />
    </Section>
    <ThemeProvider
      mode={context.globals.theme as ThemeMode}
      direction={Direction.Rtl}
      shadowRootType={context.globals.shadowRootType as ShadowRootType}
    >
      <Section label="RTL">
        <Story />
      </Section>
    </ThemeProvider>
  </div>
);
