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

import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import pkg from '../package.json';

// Everything version-related below is read from package.json, so this page cannot drift from the
// package this Storybook was built from.

const FIGMA_FILE_URL = 'https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3';
// Dist-tag this Storybook documents. The `next` branch publishes under it.
const NPM_TAG = 'next';
const ICONS_PACKAGE = '@hcl-software/enchanted-icons-react';

const npmUrl = (name: string, version?: string) =>
  `https://www.npmjs.com/package/${name}${version ? `/v/${version}` : ''}`;

const cell: CSSProperties = { textAlign: 'left', padding: '6px 10px', fontSize: 14, verticalAlign: 'top' };
const mono: CSSProperties = { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 13 };
const link: CSSProperties = { color: 'var(--color-brand-default)' };

const devVersion = (name: string) =>
  (pkg.devDependencies as Record<string, string>)[name] ?? 'not declared';

const stack: { name: string; version: string; role: string }[] = [
  { name: 'react', version: pkg.peerDependencies.react, role: 'Peer dependency. Components use React 19 APIs.' },
  { name: 'react-dom', version: pkg.peerDependencies['react-dom'], role: 'Peer dependency.' },
  {
    name: '@base-ui/react',
    version: pkg.peerDependencies['@base-ui/react'],
    role: 'Peer dependency. Unstyled, accessible primitives that most components build on.',
  },
  { name: 'typescript', version: devVersion('typescript'), role: 'Source language. Type declarations ship with the package.' },
  { name: 'sass', version: devVersion('sass'), role: 'Component styles (`*.shadow.scss`). Compiled before publishing; consumers need no Sass.' },
  { name: 'storybook', version: devVersion('storybook'), role: 'This documentation (build-time only).' },
];

const Overview = () => (
  <div style={{ fontFamily: 'var(--font-family, Inter)', maxWidth: 900, lineHeight: 1.5 }}>
    <h1>Enchanted</h1>
    <p>
      Enchanted is the React component library for HCL products, built on Base UI. This is a preview of the next major version of the package, and the components, tokens, and guides here may change.
    </p>

    <h2>Version</h2>
    <p>
      This Storybook shows <strong>{pkg.name}</strong> version <strong style={mono}>{pkg.version}</strong>. The
      components, props, and tokens on these pages are those of that version.{' '}
      Install the <code>next</code> tag with{' '}
      <code>{`npm install ${pkg.name}@${NPM_TAG}`}</code> or{' '}
      <a style={link} href={npmUrl(pkg.name, NPM_TAG)}>
        open the {NPM_TAG} tag on npm
      </a>
      .
    </p>

    <h2>Design baseline</h2>
    <p>
      The implementation follows the Figma file{' '}
      <a style={link} href={FIGMA_FILE_URL}>
        HCLED Components V3
      </a>
      . Each component page links to the Figma frame it was built from; where Figma and the code differ, the component
      page says so. Design values come from the light and dark token files in the repository, see{' '}
      <em>Guides / Theming / Tokens</em>.
    </p>

    <h2>Technical stack</h2>
    <table style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr>
          <th style={cell}>Package</th>
          <th style={cell}>Version</th>
          <th style={cell}>Role</th>
        </tr>
      </thead>
      <tbody>
        {stack.map(({ name, version, role }) => (
          <tr key={name}>
            <td style={{ ...cell, ...mono }}>{name}</td>
            <td style={{ ...cell, ...mono }}>{version}</td>
            <td style={cell}>{role}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <ul>
      <li>
        A range such as <code>^19.0.0</code> is the supported range for a consumer. A fixed number is the exact version
        the library is built and tested with.
      </li>
      <li>
        Building the library needs Node.js <code>{pkg.engines.node}</code>.
      </li>
      <li>Supported browsers: the latest stable version of Chrome, Edge, Firefox, and Safari.</li>
      <li>Accessibility target: WCAG 2.2 Level AA. Automated checks do not replace manual keyboard and screen reader checks.</li>
      <li>
        Components render inside a <code>ThemeProvider</code>, which supplies the theme tokens and the style boundary.
        See <em>Guides / Theming</em>.
      </li>
    </ul>

    <h2>Icons</h2>
    <p>
      Icons come from the separate package{' '}
      <a style={link} href={npmUrl(ICONS_PACKAGE)}>
        {ICONS_PACKAGE}
      </a>{' '}
      (version <span style={mono}>{devVersion(ICONS_PACKAGE)}</span> is used for these pages). Import each icon on its
      own, for example <code>{`import AddIcon from '${ICONS_PACKAGE}/carbon/es/add';`}</code>. The icons the components use
      themselves are bundled into the library. The icons package is not a dependency of the library, so an application
      that passes its own icons to components installs it separately.
    </p>
  </div>
);

const meta = {
  title: 'Guides/Overview',
  component: Overview,
  tags: ['!autodocs'],
} satisfies Meta<typeof Overview>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Project overview: package version, design baseline, technical stack, and icon package. */
export const Default: Story = {};
