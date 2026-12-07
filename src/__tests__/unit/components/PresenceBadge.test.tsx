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
import {
  PresenceBadge,
  PresenceBadgeBackground,
  PresenceBadgeStatus,
} from '../../../components/PresenceBadge';

describe('PresenceBadge', () => {
  it('renders with the Figma defaults', () => {
    render(<PresenceBadge data-testid="badge" />);
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveAttribute('data-status', PresenceBadgeStatus.Available);
    expect(badge).toHaveAttribute('data-background', PresenceBadgeBackground.Canvas);
  });

  it('is decorative and exposes the root as the `root` part', () => {
    render(<PresenceBadge data-testid="badge" />);
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveAttribute('aria-hidden', 'true');
    expect(badge).toHaveAttribute('part', 'root');
  });

  it.each(Object.values(PresenceBadgeStatus))('reflects the %s status', (status) => {
    render(<PresenceBadge data-testid="badge" status={status} />);
    expect(screen.getByTestId('badge')).toHaveAttribute('data-status', status);
  });

  it.each(Object.values(PresenceBadgeBackground))('reflects the %s background', (background) => {
    render(<PresenceBadge data-testid="badge" background={background} />);
    expect(screen.getByTestId('badge')).toHaveAttribute('data-background', background);
  });

  it.each(
    Object.values(PresenceBadgeStatus).filter((status) => status !== PresenceBadgeStatus.InMeeting)
  )('draws a symbol for the %s status', (status) => {
    render(<PresenceBadge data-testid="badge" status={status} />);
    expect(screen.getByTestId('badge').querySelector('svg')).toBeInTheDocument();
  });

  it('draws no symbol for the inMeeting status', () => {
    render(<PresenceBadge data-testid="badge" status={PresenceBadgeStatus.InMeeting} />);
    expect(screen.getByTestId('badge')).toBeEmptyDOMElement();
  });

  it('forwards ref, className and other span props', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<PresenceBadge ref={ref} className="custom" title="Away" />);
    expect(ref.current).toHaveClass('presenceBadgeRoot', 'custom');
    expect(ref.current).toHaveAttribute('title', 'Away');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <>
        {Object.values(PresenceBadgeStatus).map((status) => (
          <PresenceBadge key={status} status={status} />
        ))}
      </>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
