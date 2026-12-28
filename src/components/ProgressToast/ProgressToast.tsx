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

import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import CheckmarkIcon from '@hcl-software/enchanted-icons-react/carbon/es/checkmark--outline';
import ChevronDownIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--down';
import ChevronUpIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--up';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import ErrorIcon from '@hcl-software/enchanted-icons-react/carbon/es/error--filled';
import PauseIcon from '@hcl-software/enchanted-icons-react/carbon/es/pause--outline--filled';
import WarningIcon from '@hcl-software/enchanted-icons-react/carbon/es/warning';
import { cn } from '../../utils/cn';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { Progress, ProgressSize } from '../Progress';
import { Tooltip } from '../Tooltip';

/**
 * The scrolling list of items. It takes keyboard focus only while it overflows, so keyboard users can
 * scroll it even when no row has a button (axe: scrollable-region-focusable). Safari does not focus a
 * scroll box on its own. Labelled by the toast title, because a focusable region needs a name.
 */
const ProgressToastList = ({ labelledBy, children }: { labelledBy: string; children?: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () => setScrollable(el.scrollHeight > el.clientHeight);
    update();
    // Items can be added or removed, and the toast can resize, so watch the box and its content.
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(update);
    observer?.observe(el);
    if (el.firstElementChild) observer?.observe(el.firstElementChild);
    return () => observer?.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="progressToastList"
      role="region"
      aria-labelledby={labelledBy}
      tabIndex={scrollable ? 0 : undefined}
    >
      {children}
    </div>
  );
};

/** Status of a {@link ProgressToast}. Maps to the Figma `status` property. */
export const ProgressToastStatus = {
  /** Items are being processed. Shows a progress ring. The Figma default. */
  Processing: 'processing',
  /** The operation is paused. The pause button reads "Resume". */
  Paused: 'paused',
  /** The operation was stopped before it finished. */
  Stopped: 'stopped',
  /** Every item finished. */
  Success: 'success',
  /** Some items finished, some failed and some still wait. Show the matching items in the list. */
  Mixed: 'mixed',
  /** The operation failed. */
  Error: 'error',
} as const;

/** Union of the {@link ProgressToastStatus} values. */
export type ProgressToastStatusType = (typeof ProgressToastStatus)[keyof typeof ProgressToastStatus];

/** Title each status shows when `title` is not set, from the Figma description. */
const defaultTitle: Record<ProgressToastStatusType, string> = {
  [ProgressToastStatus.Processing]: 'Uploading 3 of 6 items...',
  [ProgressToastStatus.Paused]: 'Upload paused',
  [ProgressToastStatus.Stopped]: 'Stopped uploading',
  [ProgressToastStatus.Success]: 'Uploaded 6 of 6 items.',
  [ProgressToastStatus.Mixed]: 'Uploading 3 of 6 items...',
  [ProgressToastStatus.Error]: 'Failed to upload 1 item',
};

const statusIcons: Partial<Record<ProgressToastStatusType, ReactNode>> = {
  [ProgressToastStatus.Paused]: <PauseIcon aria-hidden />,
  [ProgressToastStatus.Stopped]: <ErrorIcon aria-hidden />,
  [ProgressToastStatus.Success]: <CheckmarkIcon aria-hidden />,
  [ProgressToastStatus.Mixed]: <CheckmarkIcon aria-hidden />,
  [ProgressToastStatus.Error]: <WarningIcon aria-hidden />,
};

/**
 * Props of the {@link ProgressToast}. Extends the props of a native `div`, so `className`, `style` and
 * `aria-*` work as on any element.
 */
export interface ProgressToastProps extends Omit<ComponentProps<'div'>, 'title'> {
  /**
   * Where the operation is. It sets the icon and the default title.
   * @default ProgressToastStatus.Processing
   */
  status?: ProgressToastStatusType;
  /**
   * Shows the subheader and the list. When `false` only the header shows. Figma `expanded`. It is
   * controlled: change it from `onExpandedChange`.
   * @default true
   */
  expanded?: boolean;
  /** Called with the next value when the expand button is clicked. */
  onExpandedChange?: (expanded: boolean) => void;
  /** Summary of the operation. Each status has a default. Figma `title`. */
  title?: string;
  /** Total size of the items, such as "12.4 MB". Figma `totalFileSize`. */
  totalFileSize?: string;
  /** Time left, such as "27 min 45 sec". Figma `durationLeft`. */
  durationLeft?: string;
  /**
   * Shows the subheader with the total size, the time left and the "Cancel all" button. Figma
   * `showSubheader`.
   * @default true
   */
  showSubheader?: boolean;
  /**
   * Shows the pause button while the status is `processing` or `paused`. The other statuses have none.
   * Figma `showPauseButton`.
   * @default true
   */
  showPauseButton?: boolean;
  /**
   * Shows the button that expands and collapses the toast. Figma `showExpandButton`.
   * @default true
   */
  showExpandButton?: boolean;
  /** Called when the pause button is clicked. It pauses, or resumes when the status is `paused`. */
  onPause?: () => void;
  /** Called when "Cancel all" is clicked. */
  onCancelAll?: () => void;
  /**
   * Called when the close button is clicked. The close button shows only when this is set. What closing
   * means, such as dismissing the toast or cancelling the pending items, depends on the product.
   */
  onClose?: () => void;
  /** Label of the pause button. Replace it to translate it. Defaults to "Pause", or "Resume" when paused. */
  pauseLabel?: string;
  /**
   * Label of the "Cancel all" button.
   * @default 'Cancel all'
   */
  cancelAllLabel?: string;
  /**
   * Accessible name of the expand button while the toast is collapsed.
   * @default 'View upload details'
   */
  expandLabel?: string;
  /**
   * Accessible name of the expand button while the toast is expanded.
   * @default 'Hide upload details'
   */
  collapseLabel?: string;
  /**
   * Accessible name of the close button.
   * @default 'Close'
   */
  closeLabel?: string;
  /** The items of the list: {@link ProgressListItem}s inside a `ul`. A list taller than the area scrolls. */
  children?: ReactNode;
}

/**
 * Shows the progress of an operation that takes a while and runs in the background, such as a bulk
 * upload: an overall status in the header and one item per file in a list below. Use a `Toast` for
 * actions that finish at once.
 *
 * The expand and close buttons show their labels as a {@link Tooltip}.
 *
 * It renders a plain `div` and does not use the Base UI `Toast`: Figma places it in the toast stack,
 * but the library toast provider shows message toasts only, so place and dismiss it from your own
 * code. Update `status`, `title` and the items in place as the operation advances. Restyle it with
 * design tokens, the `style` prop, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <ProgressToast status={ProgressToastStatus.Processing} totalFileSize="4.2 MB" durationLeft="2 min">
 *   <ul>
 *     <ProgressListItem fileName="Report.pdf" fileSize="1.2 MB" />
 *   </ul>
 * </ProgressToast>
 * ```
 */
export const ProgressToast = ({
  status = ProgressToastStatus.Processing,
  expanded = true,
  onExpandedChange,
  title,
  totalFileSize = '00.00 KB',
  durationLeft,
  showSubheader = true,
  showPauseButton = true,
  showExpandButton = true,
  onPause,
  onCancelAll,
  onClose,
  pauseLabel,
  cancelAllLabel = 'Cancel all',
  expandLabel = 'View upload details',
  collapseLabel = 'Hide upload details',
  closeLabel = 'Close',
  children,
  className,
  ...props
}: ProgressToastProps) => {
  const titleId = useId();
  const contentId = useId();
  const isPaused = status === ProgressToastStatus.Paused;
  const hasPause = showPauseButton && (status === ProgressToastStatus.Processing || isPaused);
  const icon = statusIcons[status];

  return (
    <div
      role="group"
      aria-labelledby={titleId}
      {...props}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      className={cn('progressToastRoot', className)}
      data-status={status}
      data-expanded={expanded ? '' : undefined}
    >
      <div className="progressToastHeader">
        <div className="progressToastHeaderContent">
          <span className="progressToastStatusIcon">
            {status === ProgressToastStatus.Processing ? (
              <Progress
                className="progressToastProgress"
                size={ProgressSize.Small}
                inverse
                aria-label={title ?? defaultTitle[status]}
              />
            ) : (
              icon
            )}
          </span>
          <p id={titleId} className="progressToastTitle">
            {title ?? defaultTitle[status]}
          </p>
        </div>
        <div className="progressToastEnd">
          {hasPause && (
            <Button variant={ButtonVariant.Text} inverse onClick={onPause}>
              {pauseLabel ?? (isPaused ? 'Resume' : 'Pause')}
            </Button>
          )}
          {showExpandButton && (
            <Tooltip title={expanded ? collapseLabel : expandLabel}>
              <Button
                variant={ButtonVariant.Text}
                color={ButtonColor.Neutral}
                size={ButtonSize.Small}
                inverse
                iconButton
                icon={expanded ? <ChevronUpIcon aria-hidden /> : <ChevronDownIcon aria-hidden />}
                aria-label={expanded ? collapseLabel : expandLabel}
                aria-expanded={expanded}
                aria-controls={contentId}
                onClick={() => onExpandedChange?.(!expanded)}
              />
            </Tooltip>
          )}
          {onClose && (
            <Tooltip title={closeLabel}>
              <Button
                variant={ButtonVariant.Text}
                color={ButtonColor.Neutral}
                size={ButtonSize.Small}
                inverse
                iconButton
                icon={<CloseIcon aria-hidden />}
                aria-label={closeLabel}
                onClick={onClose}
              />
            </Tooltip>
          )}
        </div>
      </div>
      <div id={contentId} className="progressToastBody" hidden={!expanded}>
        {showSubheader && (
          <div className="progressToastSubheader">
            <div className="progressToastSummary">
              <span className="progressToastSummaryItem">
                <span className="progressToastMuted">Total file size:</span>
                <span>{totalFileSize}</span>
              </span>
              {durationLeft && <span>{durationLeft}</span>}
            </div>
            <Button variant={ButtonVariant.Text} size={ButtonSize.Small} onClick={onCancelAll}>
              {cancelAllLabel}
            </Button>
          </div>
        )}
        <ProgressToastList labelledBy={titleId}>{children}</ProgressToastList>
      </div>
    </div>
  );
};
