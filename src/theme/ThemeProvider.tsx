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

import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useShadowRoot } from '../utils/useShadowRoot';
import { PortalContainerContext } from './PortalContainerContext';
import { boundaryStyles } from './boundaryStyles';

/** Theme modes the provider can apply through `data-theme`. */
export const ThemeMode = {
  /** The light theme. */
  Light: 'light',
  /** The dark theme. */
  Dark: 'dark',
} as const;
/** Union of the {@link ThemeMode} values. */
export type ThemeMode = (typeof ThemeMode)[keyof typeof ThemeMode];

/** Text directions the provider can apply through `dir`. */
export const Direction = {
  /** Left to right. */
  Ltr: 'ltr',
  /** Right to left. */
  Rtl: 'rtl',
} as const;
/** Union of the {@link Direction} values. */
export type Direction = (typeof Direction)[keyof typeof Direction];

/** How the provider isolates component styles; `open` and `closed` match `ShadowRootMode`. */
export const ShadowRootType = {
  /** No shadow root; component styles are injected into the host's own tree. */
  None: 'none',
  /** An open shadow root, so page scripts can reach `host.shadowRoot`. */
  Open: 'open',
  /** A closed shadow root, which page scripts cannot reach. */
  Closed: 'closed',
} as const;
/** Union of the {@link ShadowRootType} values. */
export type ShadowRootType = (typeof ShadowRootType)[keyof typeof ShadowRootType];

/** Token overrides the Storybook toolbar can switch on to demo the customization route. */
export const CustomOverrides = {
  /** No token overrides. */
  None: 'none',
  /** The demo token overrides. */
  Custom: 'custom',
} as const;
/** Union of the {@link CustomOverrides} values. */
export type CustomOverrides = (typeof CustomOverrides)[keyof typeof CustomOverrides];

/** Props of {@link ThemeProvider}. */
export interface ThemeProviderProps {
  /** Active theme mode, exposed as `data-theme` on the host. */
  mode: ThemeMode;
  /** Text direction, applied through the native `dir` attribute. Defaults to `ltr`. */
  direction?: Direction;
  /**
   * Style boundary. `open` (default) and `closed` render children into a shadow root;
   * `none` renders them in the document and adds the component styles to the document head.
   */
  shadowRootType?: ShadowRootType;
  /** Class name for the host element. */
  className?: string;
  /** Inline style for the host element; use it to override tokens. */
  style?: CSSProperties;
  /** Content rendered inside the style boundary. */
  children?: ReactNode;
}

interface HostProps {
  mode: ThemeMode;
  direction: Direction;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

const ShadowHost = ({ mode, direction, shadowRootType, className, style, children }: HostProps & { shadowRootType: ShadowRootMode }) => {
  const [root, ref] = useShadowRoot<HTMLDivElement>(shadowRootType);
  return (
    <div ref={ref} data-theme={mode} dir={direction} className={className} style={style}>
      {root &&
        createPortal(
          <>
            <style>{boundaryStyles}</style>
            <PortalContainerContext value={root}>{children}</PortalContainerContext>
          </>,
          root,
        )}
    </div>
  );
};

const DocumentHost = ({ mode, direction, className, style, children }: HostProps) => {
  // State rather than a ref object so the context updates once the element exists. Portaled content
  // renders inside the host, where the `[data-theme]` tokens, `dir` and the injected styles apply.
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  return (
    <div ref={setHost} data-theme={mode} dir={direction} className={className} style={style}>
      {/* React 19 hoists this tag to the document head and renders it once per `href`. */}
      <style href="enchanted-styles" precedence="enchanted">
        {boundaryStyles}
      </style>
      <PortalContainerContext value={host}>{children}</PortalContainerContext>
    </div>
  );
};

/**
 * Applies the theme mode and text direction, and isolates component styles in a shadow-root
 * boundary. Components render unstyled and without tokens outside a provider.
 */
export const ThemeProvider = ({
  direction = Direction.Ltr,
  shadowRootType = ShadowRootType.Open,
  ...rest
}: ThemeProviderProps) =>
  shadowRootType === ShadowRootType.None ? (
    <DocumentHost key={shadowRootType} direction={direction} {...rest} />
  ) : (
    // `attachShadow` cannot change the mode of a host that has a root, so remount on change.
    <ShadowHost key={shadowRootType} direction={direction} shadowRootType={shadowRootType} {...rest} />
  );
