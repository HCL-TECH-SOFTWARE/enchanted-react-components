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

import type { ReactNode } from 'react';
import { useRender } from '@base-ui/react/use-render';
import LaunchIcon from '@hcl-software/enchanted-icons-react/carbon/es/launch';
import { cn } from '../../utils/cn';

/** Color of a {@link Link}. Maps to the Figma `color` property. */
export const LinkColor = {
  /** The brand color at rest. For standalone links. */
  Brand: 'brand',
  /** The primary text color at rest, switching to the brand colors on hover, focus and active. */
  Neutral: 'neutral',
  /** The secondary text color at rest, switching to the brand colors on hover, focus and active. */
  NeutralSecondary: 'neutralSecondary',
} as const;

/** Union of the {@link LinkColor} values. */
export type LinkColorType = (typeof LinkColor)[keyof typeof LinkColor];

/** When a {@link Link} is underlined. Maps to the Figma `underline` property. */
export const LinkUnderline = {
  /** Always underlined. Use it for any link inside running text, as color alone is not enough (WCAG 1.4.1). */
  Always: 'always',
  /** Underlined on hover and while pressed. Use it where the context makes the link obvious. */
  Hover: 'hover',
} as const;

/** Union of the {@link LinkUnderline} values. */
export type LinkUnderlineType = (typeof LinkUnderline)[keyof typeof LinkUnderline];

/**
 * The Figma properties of a {@link Link}. The label is `children`. The Figma `state` property (default,
 * hover, focus, active, visited) has no prop: it is CSS (`:hover`, `:focus-visible`, `:active`,
 * `:visited`). The Figma `textStyle` property is a design-time preview only: a link inherits the font
 * of the text around it.
 */
export interface LinkOwnProps {
  /**
   * Color of the link.
   * @default LinkColor.Brand
   */
  color?: LinkColorType;
  /**
   * When the link is underlined.
   * @default LinkUnderline.Always
   */
  underline?: LinkUnderlineType;
  /**
   * Uses light colors so the link stays readable on a dark surface. Figma `inverse`.
   * @default false
   */
  inverse?: boolean;
  /**
   * Dims the link and takes it out of interaction. A link has no native disabled state, so the
   * component renders it without `href` and with `aria-disabled="true"`. Prefer plain text. Figma `disabled`.
   * @default false
   */
  disabled?: boolean;
  /**
   * Opens the link in a new tab, with `rel="noopener noreferrer"`, and shows the launch icon followed
   * by visually hidden text that says so. Figma `external`.
   * @default false
   */
  external?: boolean;
  /**
   * Visually hidden text read after the label of an `external` link. Replace it to translate it.
   * @default '(opens in new tab)'
   */
  externalLabel?: string;
}

/**
 * Props of the {@link Link}: the Figma properties plus the props of a native `a` (including `href`,
 * `target`, `rel` and `ref`) and `render`, which renders the link as another element such as a
 * router link.
 */
export interface LinkProps extends LinkOwnProps, Omit<useRender.ComponentProps<'a'>, 'color'> {
  /** Text of the link. Figma `label`. */
  children?: ReactNode;
}

/**
 * Takes the user to another page or view, or opens an in-context dialog, with a single click. Use a
 * text `Button` for actions that change data.
 *
 * It renders a native `a` and has no Base UI primitive: pass `render` to render a router link
 * instead. Hover, focus, active and visited looks are applied automatically. Inside a Toolbar use
 * `Toolbar.Link`, and inside a NavigationMenu use `NavigationMenu.Link`. Restyle it with design
 * tokens, the `style` prop, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Link href="/docs">Read the docs</Link>
 * ```
 *
 * @example
 * ```tsx
 * // A router link
 * <Link render={<RouterLink to="/docs" />}>Read the docs</Link>
 * ```
 */
export const Link = ({
  color = LinkColor.Brand,
  underline = LinkUnderline.Always,
  inverse = false,
  disabled = false,
  external = false,
  externalLabel = '(opens in new tab)',
  className,
  render,
  ref,
  href,
  target,
  rel,
  children,
  ...anchorProps
}: LinkProps) => {
  // A disabled link keeps no `href`, so it is not a link for the browser or for assistive technology.
  const showsExternal = external && !disabled;

  return useRender({
    render,
    ref,
    defaultTagName: 'a',
    props: {
      ...anchorProps,
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      ...{ part: 'root' },
      className: cn('linkRoot', className),
      href: disabled ? undefined : href,
      target: showsExternal ? '_blank' : target,
      rel: showsExternal ? 'noopener noreferrer' : rel,
      'aria-disabled': disabled ? true : undefined,
      // An `a` without `href` has no role, so a disabled link names its role itself.
      role: disabled ? 'link' : undefined,
      'data-color': color,
      'data-underline': underline,
      'data-inverse': inverse ? '' : undefined,
      'data-disabled': disabled ? '' : undefined,
      children: (
        <>
          {children}
          {showsExternal && (
            <>
              <LaunchIcon className="linkExternalIcon" aria-hidden />
              {/* The space keeps the label and the hidden text from running together in the accessible name. */}{' '}
              <span className="linkVisuallyHidden">{externalLabel}</span>
            </>
          )}
        </>
      ),
    },
  });
};
