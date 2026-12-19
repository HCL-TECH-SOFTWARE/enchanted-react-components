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

import alertDialogStyles from '../components/AlertDialog/AlertDialog.shadow.scss?inline';
import avatarStyles from '../components/Avatar/Avatar.shadow.scss?inline';
import drawerStyles from '../components/Drawer/Drawer.shadow.scss?inline';
import avatarGroupStyles from '../components/AvatarGroup/AvatarGroup.shadow.scss?inline';
import dialogStyles from '../components/Dialog/Dialog.shadow.scss?inline';
import buttonStyles from '../components/Button/Button.shadow.scss?inline';
import filterButtonStyles from '../components/FilterButton/FilterButton.shadow.scss?inline';
import checkboxStyles from '../components/Checkbox/Checkbox.shadow.scss?inline';
import listIndentStyles from '../components/ListIndent/ListIndent.shadow.scss?inline';
import sidebarListItemStyles from '../components/SidebarListItem/SidebarListItem.shadow.scss?inline';
import listItemStyles from '../components/ListItem/ListItem.shadow.scss?inline';
import menuStyles from '../components/Menu/Menu.shadow.scss?inline';
import autocompleteStyles from '../components/Autocomplete/Autocomplete.shadow.scss?inline';
import selectStyles from '../components/Select/Select.shadow.scss?inline';
import formLabelStyles from '../components/FormLabel/FormLabel.shadow.scss?inline';
import textFieldStyles from '../components/TextField/TextField.shadow.scss?inline';
import checkboxGroupStyles from '../components/CheckboxGroup/CheckboxGroup.shadow.scss?inline';
import chipStyles from '../components/Chip/Chip.shadow.scss?inline';
import switchStyles from '../components/Switch/Switch.shadow.scss?inline';
import tagStyles from '../components/Tag/Tag.shadow.scss?inline';
import radioStyles from '../components/Radio/Radio.shadow.scss?inline';
import radioGroupStyles from '../components/RadioGroup/RadioGroup.shadow.scss?inline';
import badgeStyles from '../components/Badge/Badge.shadow.scss?inline';
import toggleButtonStyles from '../components/ToggleButton/ToggleButton.shadow.scss?inline';
import toggleButtonGroupStyles from '../components/ToggleButtonGroup/ToggleButtonGroup.shadow.scss?inline';
import fabStyles from '../components/Fab/Fab.shadow.scss?inline';
import assetCardStyles from '../components/AssetCard/AssetCard.shadow.scss?inline';
import cardStyles from '../components/Card/Card.shadow.scss?inline';
import dragHandleStyles from '../components/DragHandle/DragHandle.shadow.scss?inline';
import presenceBadgeStyles from '../components/PresenceBadge/PresenceBadge.shadow.scss?inline';
import popoverStyles from '../components/Popover/Popover.shadow.scss?inline';
import alertStyles from '../components/Alert/Alert.shadow.scss?inline';
import progressStyles from '../components/Progress/Progress.shadow.scss?inline';
import progressListItemStyles from '../components/ProgressListItem/ProgressListItem.shadow.scss?inline';
import progressToastStyles from '../components/ProgressToast/ProgressToast.shadow.scss?inline';
import toastStyles from '../components/Toast/Toast.shadow.scss?inline';
import meterStyles from '../components/Meter/Meter.shadow.scss?inline';
import comboboxStyles from '../components/Combobox/Combobox.shadow.scss?inline';
import panelStyles from '../components/Panel/Panel.shadow.scss?inline';
import listSubheaderStyles from '../components/ListSubheader/ListSubheader.shadow.scss?inline';
import tableStyles from '../components/Table/Table.shadow.scss?inline';
import tableCellStyles from '../components/TableCell/TableCell.shadow.scss?inline';
import tableHeaderCellStyles from '../components/TableHeaderCell/TableHeaderCell.shadow.scss?inline';
import tableRowStyles from '../components/TableRow/TableRow.shadow.scss?inline';
import tableHeaderRowStyles from '../components/TableHeaderRow/TableHeaderRow.shadow.scss?inline';
import tableToolbarStyles from '../components/TableToolbar/TableToolbar.shadow.scss?inline';
import tablePaginationStyles from '../components/TablePagination/TablePagination.shadow.scss?inline';
import tabStyles from '../components/Tab/Tab.shadow.scss?inline';
import tabsStyles from '../components/Tabs/Tabs.shadow.scss?inline';
import tabDynamicStyles from '../components/TabDynamic/TabDynamic.shadow.scss?inline';
import tabsDynamicStyles from '../components/TabsDynamic/TabsDynamic.shadow.scss?inline';
import headerStyles from '../components/Header/Header.shadow.scss?inline';
import sectionHeaderStyles from '../components/SectionHeader/SectionHeader.shadow.scss?inline';
import toolbarStyles from '../components/Toolbar/Toolbar.shadow.scss?inline';
import tooltipStyles from '../components/Tooltip/Tooltip.shadow.scss?inline';
import treeItemStyles from '../components/TreeItem/TreeItem.shadow.scss?inline';
import linkStyles from '../components/Link/Link.shadow.scss?inline';
import breadcrumbStyles from '../components/Breadcrumb/Breadcrumb.shadow.scss?inline';
import breadcrumbsStyles from '../components/Breadcrumbs/Breadcrumbs.shadow.scss?inline';
import splitButtonStyles from '../components/SplitButton/SplitButton.shadow.scss?inline';

// One `import x from '../components/<Component>/<Component>.shadow.scss?inline'` per component
// that has styles, concatenated below.
const componentStyles: string[] = [
  alertStyles,
  alertDialogStyles,
  avatarStyles,
  avatarGroupStyles,
  buttonStyles,
  filterButtonStyles,
  checkboxStyles,
  chipStyles,
  dialogStyles,
  drawerStyles,
  checkboxGroupStyles,
  switchStyles,
  radioStyles,
  radioGroupStyles,
  tagStyles,
  badgeStyles,
  fabStyles,
  assetCardStyles,
  cardStyles,
  dragHandleStyles,
  presenceBadgeStyles,
  progressStyles,
  progressListItemStyles,
  progressToastStyles,
  listSubheaderStyles,
  formLabelStyles,
  listIndentStyles,
  sidebarListItemStyles,
  listItemStyles,
  menuStyles,
  selectStyles,
  autocompleteStyles,
  textFieldStyles,
  toggleButtonStyles,
  toggleButtonGroupStyles,
  popoverStyles,
  toastStyles,
  meterStyles,
  tableStyles,
  tableCellStyles,
  tableHeaderCellStyles,
  tableRowStyles,
  tableHeaderRowStyles,
  tableToolbarStyles,
  tablePaginationStyles,
  comboboxStyles,
  panelStyles,
  tabStyles,
  tabsStyles,
  tabDynamicStyles,
  tabsDynamicStyles,
  headerStyles,
  sectionHeaderStyles,
  toolbarStyles,
  tooltipStyles,
  treeItemStyles,
  linkStyles,
  breadcrumbStyles,
  breadcrumbsStyles,
  // After buttonStyles: it adjusts the nested Buttons at equal specificity.
  splitButtonStyles,
];

/** The concatenated CSS of every component, injected by `ThemeProvider`. */
export const boundaryStyles = componentStyles.join('\n');
