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
import FolderIcon from '@hcl-software/enchanted-icons-react/carbon/es/folder';
import ImageIcon from '@hcl-software/enchanted-icons-react/carbon/es/image';
import NotAvailableIcon from '@hcl-software/enchanted-icons-react/carbon/es/not-available';
import RetryFailedIcon from '@hcl-software/enchanted-icons-react/carbon/es/retry--failed';
import CheckmarkIcon from '@hcl-software/enchanted-icons-react/carbon/es/checkmark--outline';
import WarningIcon from '@hcl-software/enchanted-icons-react/carbon/es/warning';
import { cn } from '../../utils/cn';
import { Avatar, AvatarSize, AvatarVariant } from '../Avatar';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { Progress, ProgressSize } from '../Progress';
import { Tooltip, TooltipSize } from '../Tooltip';

/** Status of a {@link ProgressListItem}. Maps to the Figma `status` property. */
export const ProgressListItemStatus = {
  /** The item is being processed. Shows a progress ring. The Figma default. */
  Processing: 'processing',
  /** The item waits for its turn. Its name and size look disabled and it shows a progress ring. */
  Pending: 'pending',
  /** The item finished. Shows a check mark. */
  Success: 'success',
  /** The item failed. Shows a warning icon and an image icon in place of the thumbnail. */
  Error: 'error',
} as const;

/** Union of the {@link ProgressListItemStatus} values. */
export type ProgressListItemStatusType = (typeof ProgressListItemStatus)[keyof typeof ProgressListItemStatus];

/** Status text each status shows when `statusText` is not set. Figma `statusText`. */
const defaultStatusText: Record<ProgressListItemStatusType, string> = {
  [ProgressListItemStatus.Processing]: 'Uploading...',
  [ProgressListItemStatus.Pending]: 'Waiting...',
  [ProgressListItemStatus.Success]: 'Uploaded.',
  [ProgressListItemStatus.Error]: 'Upload failed.',
};

/** Accessible name of the action button each status shows when `actionLabel` is not set. */
const defaultActionLabel: Record<ProgressListItemStatusType, string> = {
  [ProgressListItemStatus.Processing]: 'Stop uploading',
  [ProgressListItemStatus.Pending]: 'Stop uploading',
  [ProgressListItemStatus.Success]: 'View location',
  [ProgressListItemStatus.Error]: 'Retry upload',
};

const actionIcons: Record<ProgressListItemStatusType, ReactNode> = {
  [ProgressListItemStatus.Processing]: <NotAvailableIcon aria-hidden />,
  [ProgressListItemStatus.Pending]: <NotAvailableIcon aria-hidden />,
  [ProgressListItemStatus.Success]: <FolderIcon aria-hidden />,
  [ProgressListItemStatus.Error]: <RetryFailedIcon aria-hidden />,
};

/**
 * Props of the {@link ProgressListItem}. Extends the props of a native `li`, so `onClick` and `aria-*`
 * work as on any list item. Hover, focus and active looks are applied automatically and have no prop.
 */
export interface ProgressListItemProps extends Omit<ComponentProps<'li'>, 'children'> {
  /**
   * Where the item is in its process.
   * @default ProgressListItemStatus.Processing
   */
  status?: ProgressListItemStatusType;
  /** Name of the file or operation. It is cut with an ellipsis when it does not fit. Figma `fileName`. */
  fileName?: string;
  /** Size of the file, such as "12.4 KB". Figma `size`; renamed to avoid a clash with sizes in the library. */
  fileSize?: string;
  /**
   * Shows the file size. Figma `showSize`.
   * @default true
   */
  showSize?: boolean;
  /**
   * Text that describes the status, such as "Uploading...". Replace it to translate it or to word it
   * for another kind of operation. Each status has a default.
   */
  statusText?: string;
  /**
   * Content shown after the status text of an item, such as a "Learn more" link for a failure. Figma
   * `link`, which only the `error` status shows.
   */
  link?: ReactNode;
  /**
   * URL of the thumbnail. The `error` status shows an image icon instead. Without a URL the avatar
   * shows the image icon.
   */
  thumbnailSrc?: string;
  /**
   * How far the process is, from 0 to 100, for `processing` and `pending` items. Leave it out when the
   * duration is unknown: the ring then turns without an end.
   */
  progress?: number;
  /**
   * Called when the action button is clicked. The button shows only when this is set, and only while
   * the item is hovered, focused or pressed. Figma `actionButton`. What it does depends on the status:
   * stop, view the location, or retry.
   */
  onAction?: () => void;
  /**
   * Accessible name of the action button. Each status has a default: "Stop uploading", "View
   * location" or "Retry upload".
   */
  actionLabel?: string;
  /**
   * Draws a line under the item. Figma `showDivider`.
   * @default true
   */
  showDivider?: boolean;
}

/**
 * Shows one file or operation of a list of uploads with its name, size and status. Render the items in
 * a list: `ul` or any element with `role="list"`. Use it inside a {@link ProgressToast}, or on its own
 * below a drop zone.
 *
 * It renders a native `li` and has no Base UI primitive. Keyboard focus lands on its action
 * button, whose label also shows as a {@link Tooltip}. Restyle it with design tokens, the `style` prop, or `::part(root)` on the `ThemeProvider`
 * host.
 *
 * @example
 * ```tsx
 * <ul>
 *   <ProgressListItem status={ProgressListItemStatus.Success} fileName="Report.pdf" fileSize="1.2 MB" />
 * </ul>
 * ```
 */
export const ProgressListItem = ({
  status = ProgressListItemStatus.Processing,
  fileName = 'File name',
  fileSize = '00.00 KB',
  showSize = true,
  statusText,
  link,
  thumbnailSrc,
  progress,
  onAction,
  actionLabel,
  showDivider = true,
  className,
  ...props
}: ProgressListItemProps) => {
  const text = statusText ?? defaultStatusText[status];
  const buttonLabel = actionLabel ?? defaultActionLabel[status];
  const isError = status === ProgressListItemStatus.Error;
  const showsProgress = status === ProgressListItemStatus.Processing || status === ProgressListItemStatus.Pending;

  return (
    <li
      {...props}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      className={cn('progressListItemRoot', className)}
      data-status={status}
      data-divider={showDivider ? '' : undefined}
    >
      <div className="progressListItemContent">
        <Avatar
          variant={AvatarVariant.Rounded}
          size={AvatarSize.Size32}
          src={isError ? undefined : thumbnailSrc}
          icon={<ImageIcon />}
        />
        <div className="progressListItemText">
          <span className="progressListItemName">{fileName}</span>
          <span className="progressListItemDescription">
            {showSize && <span className="progressListItemSize">{fileSize}</span>}
            <span className="progressListItemStatus">
              <span className="progressListItemStatusText">{text}</span>
              {isError && link && <span className="progressListItemLink">{link}</span>}
            </span>
          </span>
        </div>
        <div className="progressListItemEnd">
          <span className="progressListItemIndicator">
            {showsProgress && <Progress size={ProgressSize.Small} value={progress ?? null} aria-label={text} />}
            {status === ProgressListItemStatus.Success && <CheckmarkIcon aria-hidden />}
            {isError && <WarningIcon aria-hidden />}
          </span>
          {onAction && (
            // The tooltip repeats the accessible name of the icon-only button (Figma `actionButton`).
            <Tooltip title={buttonLabel} size={TooltipSize.Small}>
              <Button
                className="progressListItemAction"
                variant={ButtonVariant.Text}
                color={ButtonColor.Neutral}
                size={ButtonSize.Small}
                iconButton
                icon={actionIcons[status]}
                aria-label={buttonLabel}
                onClick={onAction}
              />
            </Tooltip>
          )}
        </div>
      </div>
      {showDivider && <div className="progressListItemDivider" aria-hidden="true" />}
    </li>
  );
};
