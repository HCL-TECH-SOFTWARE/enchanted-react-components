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
import { Button as BaseButton } from '@base-ui/react/button';
import AiSparkleIcon from '@hcl-software/enchanted-icons-react/apps/es/ai--sparkle';
import { cn } from '../../utils/cn';

/** Look of a {@link Fab}. Maps to the Figma `variant` property. */
export const FabVariant = {
  /** Filled brand color. Use for the main action of a screen. The default. */
  Contained: 'contained',
  /** White fill with a brand stroke. Use where a filled button would be too heavy. */
  Outlined: 'outlined',
  /** Filled with the AI color. Use for an action that starts an AI feature. */
  Ai: 'ai',
} as const;

/** Union of the {@link FabVariant} values. */
export type FabVariantType = (typeof FabVariant)[keyof typeof FabVariant];

/**
 * Props of the {@link Fab}. Extends the Base UI `Button` props, so `onClick`, `type`, `disabled`
 * and `aria-*` work as on a native button. Hover, focus and active looks are applied
 * automatically and have no prop. The Figma `showBadge` property is not implemented, because there
 * is no Badge component yet.
 */
export interface FabProps extends Omit<ComponentProps<typeof BaseButton>, 'children'> {
  /**
   * Look of the button: `contained`, `outlined` or `ai`. Figma `variant`.
   * @default FabVariant.Contained
   */
  variant?: FabVariantType;
  /**
   * Shows the `label` next to the icon, which makes the button wider. Without it the button is a
   * 40×40px square and needs an `aria-label`. Figma `extended`.
   * @default false
   */
  extended?: boolean;
  /**
   * Text next to the icon. Shown only when `extended` is `true`. Figma `label`.
   */
  label?: string;
  /**
   * Icon of the button. Figma `icon`, an instance swap whose default in Figma is the AI sparkle,
   * which is also the default here. Pass the icon that matches the action.
   * @default <AiSparkleIcon />
   */
  icon?: ReactNode;
}

/**
 * The main action of a screen, drawn as a raised button. Use at most one per screen, and only when
 * it is the most suitable way to present the main action. For ordinary actions, use {@link Button}.
 *
 * It builds on the Base UI `Button`, which receives all other props. Its position on the screen is
 * up to you: it does not fix itself to a corner. Restyle it with design tokens, the `style` prop,
 * or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Fab icon={<AddIcon />} aria-label="Add item" onClick={addItem} />
 * ```
 *
 * @example
 * ```tsx
 * <Fab extended label="Compose" icon={<EditIcon />} />
 * ```
 */
export const Fab = ({
  variant = FabVariant.Contained,
  extended = false,
  label,
  icon = <AiSparkleIcon />,
  className,
  ...props
}: FabProps) => (
  <BaseButton
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    // Base UI accepts a function for `className`, so the class is merged into either form.
    className={typeof className === 'function' ? (state) => cn('fabRoot', className(state)) : cn('fabRoot', className)}
    data-variant={variant}
    data-extended={extended || undefined}
  >
    <span className="fabIcon">{icon}</span>
    {extended && label && <span className="fabLabel">{label}</span>}
  </BaseButton>
);
