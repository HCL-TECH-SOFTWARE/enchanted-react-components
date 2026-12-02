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

import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../utils/cn';

/** Meaning of a {@link Tag}. Maps to the Figma `type` property. */
export const TagType = {
  /** Something needs attention but is not broken. */
  Warning: 'warning',
  /** An operation or state completed as intended. */
  Success: 'success',
  /** Something failed or is invalid. */
  Error: 'error',
  /** Neutral information that is worth highlighting. */
  Info: 'info',
  /** No particular status. Use for plain categories. */
  Neutral: 'neutral',
  /** Something new or recommended. */
  Discovery: 'discovery',
} as const;

/** Union of the {@link TagType} values. */
export type TagTypeType = (typeof TagType)[keyof typeof TagType];

/** Visual weight of a {@link Tag}. Maps to the Figma `emphasis` property. */
export const TagEmphasis = {
  /** Light fill with a border. Use for most tags. */
  Subtle: 'subtle',
  /** Solid fill without a border. Use to draw attention. */
  Bold: 'bold',
} as const;

/** Union of the {@link TagEmphasis} values. */
export type TagEmphasisType = (typeof TagEmphasis)[keyof typeof TagEmphasis];

/**
 * Props of the {@link Tag}. Extends the props of a native `span`, which are passed through. The text
 * is `children`. A tag is not interactive and has no hover, focus or active look.
 */
export interface TagProps extends ComponentProps<'span'> {
  /**
   * What the tag means: `warning`, `success`, `error`, `info`, `neutral` or `discovery`. It sets the
   * color, so also say it in the text or the icon.
   * @default TagType.Warning
   */
  type?: TagTypeType;
  /**
   * How strongly the tag stands out: `subtle` (light fill with a border) or `bold` (solid fill).
   * @default TagEmphasis.Subtle
   */
  emphasis?: TagEmphasisType;
  /**
   * Icon shown before the text. Omit it to show none. Figma `icon` and `showIcon`: the icon is
   * visible when this prop is set. The icon is decorative, so it is hidden from assistive technology.
   */
  icon?: ReactNode;
  /**
   * Count shown after the text, such as the number of items. Omit it to show none. Figma `count`
   * and `showCount`: the count is visible when this prop is set.
   */
  count?: string;
  /** Text of the tag. Keep it short. Figma `text`. */
  children?: ReactNode;
}

/**
 * A compact, inline label that categorizes or annotates content with short text, such as a status
 * next to a name. It is not interactive; for dismissible or actionable elements, use a chip.
 *
 * Color alone must not carry the meaning: the text, or the icon together with the text, has to say
 * it. There is no Base UI primitive for a tag, so it renders a `span` and passes all other props to
 * it. Restyle it with design tokens, the `style` prop, or `::part(root)` on the `ThemeProvider`
 * host.
 *
 * @example
 * ```tsx
 * <Tag type={TagType.Success} icon={<CheckmarkIcon />}>Published</Tag>
 * ```
 *
 * @example
 * ```tsx
 * <Tag type={TagType.Info} emphasis={TagEmphasis.Bold} count="2">Drafts</Tag>
 * ```
 */
export const Tag = ({
  type = TagType.Warning,
  emphasis = TagEmphasis.Subtle,
  icon,
  count,
  children,
  className,
  ...props
}: TagProps) => (
  <span
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={cn('tagRoot', className)}
    data-type={type}
    data-emphasis={emphasis}
  >
    {icon && (
      <span className="tagIcon" aria-hidden="true">
        {icon}
      </span>
    )}
    {children && <span className="tagLabel">{children}</span>}
    {count && <span className="tagCount">{count}</span>}
  </span>
);
