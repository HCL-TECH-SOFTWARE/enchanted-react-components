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

/*
 * Version switcher for the published, versioned Storybooks.
 *
 * Keep this file IDENTICAL on every release branch (main, v2.x, next).
 *
 * How it works:
 * - Each version is a full static Storybook build in its own folder on the
 *   gh-pages branch (e.g. /v2/, /v3/, /next/). The current stable version is
 *   additionally deployed to the root so old links keep working.
 * - A single versions.json at the root lists all versions. It is looked up
 *   relative to the page (./versions.json, then ../versions.json), so no host
 *   or base path is hardcoded and older builds pick up newly added versions.
 * - When switching, the current story/doc is kept if it exists in the target
 *   build's index.json; otherwise the version's optional `landing` path from
 *   versions.json is opened, then the introduction page, then Storybook's
 *   default landing page.
 * - If no versions.json is found (e.g. `npm run storybook` locally), the
 *   switcher renders nothing.
 *
 * Plain React.createElement is used (no JSX) so the file needs no extra
 * transpilation setup on either the webpack (main, v2.x) or vite (next) build.
 */

// eslint-why browser globals (window, fetch, URL) are not declared for .storybook/*.js in every branch's ESLint config
/* eslint-disable no-undef */

import React, { useEffect, useState } from 'react';
import { addons, types } from 'storybook/manager-api';
import { styled } from 'storybook/theming';

const ADDON_ID = 'enchanted/version-switcher';
const TOOL_ID = `${ADDON_ID}/tool`;
const FALLBACK_ENTRY = 'introduction--docs';
const VERSIONS_CANDIDATES = ['versions.json', '../versions.json'];

const STATUS_LABELS = {
  current: 'Current',
  legacy: 'Legacy',
  preview: 'Preview',
};

const trimSlashes = (value) => {
  return String(value || '').replace(/^\/+|\/+$/g, '');
};

const isValidManifest = (data) => {
  return Boolean(
    data
    && Array.isArray(data.versions)
    && data.versions.length > 0
    && data.versions.every((v) => {
      return v && typeof v.id === 'string' && typeof v.path === 'string';
    }),
  );
};

/**
 * Fetches and validates versions.json from one candidate location.
 * @returns {Promise<{ manifest: object, baseUrl: URL } | null>}
 */
const fetchManifestAt = async (candidate) => {
  const url = new URL(candidate, window.location.href);
  try {
    const response = await fetch(url.href, { cache: 'no-cache' });
    if (!response.ok) {
      return null;
    }
    const data = await response.json();
    return isValidManifest(data) ? { manifest: data, baseUrl: new URL('.', url) } : null;
  } catch {
    // Not found / not JSON.
    return null;
  }
};

/**
 * Finds versions.json relative to the current page, trying candidates in order.
 * @returns {Promise<{ manifest: object, baseUrl: URL } | null>}
 */
const loadManifest = async (index = 0) => {
  if (index >= VERSIONS_CANDIDATES.length) {
    return null;
  }
  const result = await fetchManifestAt(VERSIONS_CANDIDATES[index]);
  return result || loadManifest(index + 1);
};

/**
 * Returns the version id of the build currently being viewed.
 * The root deployment maps to manifest.current.
 */
const getActiveVersionId = (manifest, baseUrl) => {
  const relative = window.location.pathname.startsWith(baseUrl.pathname)
    ? window.location.pathname.slice(baseUrl.pathname.length)
    : '';
  const folder = trimSlashes(relative).split('/')[0];
  const match = manifest.versions.find((v) => {
    return trimSlashes(v.path) === folder && folder !== '';
  });
  if (match) {
    return match.id;
  }
  return manifest.current || manifest.versions[0].id;
};

/**
 * Builds the URL to open in the target version, keeping the current
 * story/doc when the target build contains it.
 */
const buildTargetUrl = async (targetBaseUrl, landing) => {
  const currentPath = new URLSearchParams(window.location.search).get('path');
  const entryId = currentPath ? currentPath.split('/').pop() : null;

  let entries = {};
  try {
    const response = await fetch(new URL('index.json', targetBaseUrl).href, { cache: 'no-cache' });
    if (response.ok) {
      entries = (await response.json()).entries || {};
    }
  } catch {
    // Index not readable: fall back below.
  }

  const target = new URL(targetBaseUrl.href);
  if (entryId && entries[entryId]) {
    target.searchParams.set('path', currentPath);
  } else if (landing && entries[String(landing).split('/').pop()]) {
    target.searchParams.set('path', landing);
  } else if (entries[FALLBACK_ENTRY]) {
    target.searchParams.set('path', `/docs/${FALLBACK_ENTRY}`);
  }
  // Otherwise no path: Storybook opens its default landing page.
  return target.href;
};

const Wrapper = styled.div(({ theme }) => {
  return {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    height: '100%',
    padding: '0 4px',
    fontFamily: theme.typography.fonts.base,
    fontSize: theme.typography.size.s2,
  };
});

const Select = styled.select(({ theme }) => {
  return {
    appearance: 'auto',
    height: 28,
    padding: '0 6px',
    border: `1px solid ${theme.appBorderColor}`,
    borderRadius: theme.input.borderRadius,
    background: theme.input.background,
    color: theme.input.color,
    font: 'inherit',
    cursor: 'pointer',
    '&:focus-visible': {
      outline: `2px solid ${theme.color.secondary}`,
      outlineOffset: 1,
    },
  };
});

const StatusPill = styled.span(({ theme, status }) => {
  const colors = {
    legacy: theme.color.warning,
    // Not theme.color.secondary: that is Storybook's own UI blue and would not stand out.
    // Fixed fuchsia keeps at least 3.5:1 contrast on both the light and dark manager themes.
    preview: '#d946ef',
    current: theme.color.positive,
  };
  const color = colors[status] || theme.color.mediumdark;
  return {
    padding: '2px 8px',
    borderRadius: 10,
    border: `1px solid ${color}`,
    color,
    fontSize: theme.typography.size.s1,
    fontWeight: theme.typography.weight.bold,
    lineHeight: '16px',
    whiteSpace: 'nowrap',
  };
});

const VersionSwitcher = () => {
  const [state, setState] = useState(null);
  const [navigating, setNavigating] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      const result = await loadManifest();
      if (!cancelled && result) {
        setState({
          ...result,
          activeId: getActiveVersionId(result.manifest, result.baseUrl),
        });
      }
    };
    init();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!state) {
    return null;
  }

  const { manifest, baseUrl, activeId } = state;
  const active = manifest.versions.find((v) => {
    return v.id === activeId;
  });

  const onChange = async (event) => {
    const target = manifest.versions.find((v) => {
      return v.id === event.target.value;
    });
    if (!target || target.id === activeId) {
      return;
    }
    setNavigating(true);
    const targetBaseUrl = new URL(`${trimSlashes(target.path)}/`, baseUrl);
    window.location.href = await buildTargetUrl(targetBaseUrl, target.landing);
  };

  return React.createElement(
    Wrapper,
    null,
    React.createElement(
      Select,
      {
        'aria-label': 'Library version',
        title: 'Switch library version',
        value: activeId,
        disabled: navigating,
        onChange,
      },
      manifest.versions.map((v) => {
        return React.createElement('option', { key: v.id, value: v.id }, v.label || v.id);
      }),
    ),
    active && STATUS_LABELS[active.status]
      ? React.createElement(StatusPill, { status: active.status }, STATUS_LABELS[active.status])
      : null,
  );
};

addons.register(ADDON_ID, () => {
  // Deferred by one microtask so the tool is added after Storybook's own
  // toolbar globals (Light / LTR / ...), which places it at the END of the
  // left toolbar. Storybook renders tools in registration order; this relies
  // on that (undocumented) behavior. Without the deferral it sits before them.
  queueMicrotask(() => {
    addons.add(TOOL_ID, {
      type: types.TOOL,
      title: 'Version switcher',
      match: ({ viewMode }) => {
        return viewMode === 'story' || viewMode === 'docs';
      },
      render: () => {
        return React.createElement(VersionSwitcher);
      },
    });
  });
});
