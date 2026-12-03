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

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from '../../axe';
import { Tag, TagEmphasis, TagType } from '../../../components/Tag';

describe('Tag', () => {
  it('renders its text with the Figma defaults', () => {
    render(<Tag>Draft</Tag>);
    const tag = screen.getByText('Draft').parentElement as HTMLElement;
    expect(tag.tagName).toBe('SPAN');
    expect(tag).toHaveAttribute('data-type', TagType.Warning);
    expect(tag).toHaveAttribute('data-emphasis', TagEmphasis.Subtle);
  });

  it('exposes the root as the `root` part for ::part styling', () => {
    render(<Tag data-testid="tag">Draft</Tag>);
    expect(screen.getByTestId('tag')).toHaveAttribute('part', 'root');
  });

  it.each(Object.values(TagType))('reflects the %s type', (type) => {
    render(
      <Tag data-testid="tag" type={type}>
        Draft
      </Tag>,
    );
    expect(screen.getByTestId('tag')).toHaveAttribute('data-type', type);
  });

  it.each(Object.values(TagEmphasis))('reflects the %s emphasis', (emphasis) => {
    render(
      <Tag data-testid="tag" emphasis={emphasis}>
        Draft
      </Tag>,
    );
    expect(screen.getByTestId('tag')).toHaveAttribute('data-emphasis', emphasis);
  });

  it('renders the icon before the text and hides it from assistive technology', () => {
    render(<Tag icon={<svg data-testid="icon" />}>Draft</Tag>);
    const icon = screen.getByTestId('icon');
    expect(icon.parentElement).toHaveAttribute('aria-hidden', 'true');
    const tag = screen.getByText('Draft').parentElement as HTMLElement;
    expect(tag.firstElementChild).toContainElement(icon);
  });

  it('renders the count after the text', () => {
    render(<Tag count="2">Drafts</Tag>);
    const count = screen.getByText('2');
    expect(count.parentElement?.lastElementChild).toBe(count);
    expect(screen.getByText('Drafts').nextElementSibling).toBe(count);
  });

  it('renders no icon, label or count wrappers when none are given', () => {
    render(<Tag data-testid="tag" />);
    expect(screen.getByTestId('tag')).toBeEmptyDOMElement();
  });

  it('merges a custom className and forwards ref and other attributes', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Tag ref={ref} className="custom" data-testid="tag" title="Status">
        Draft
      </Tag>,
    );
    const tag = screen.getByTestId('tag');
    expect(ref.current).toBe(tag);
    expect(tag).toHaveClass('tagRoot', 'custom');
    expect(tag).toHaveAttribute('title', 'Status');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Tag type={TagType.Success} icon={<svg />} count="2">
        Published
      </Tag>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
