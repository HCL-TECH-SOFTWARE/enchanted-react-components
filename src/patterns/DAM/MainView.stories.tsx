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

import type { Meta, StoryObj } from "@storybook/react-vite";
import { DamApp } from "./DamApp";
import { DamSection } from "./navigation";

const meta = {
  title: "Patterns/DAM/Main-View",
  component: DamApp,
  tags: ["autodocs"],
  parameters: { layout: "padded", chromatic: { disableSnapshot: true } },
} satisfies Meta<typeof DamApp>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The DAM overview as designed by UI / UX ("Subfolder 2" with its collections and assets), and a working
 * demo: open folders from the cards or the breadcrumbs, search, filter by type, sort by name, switch between
 * the grid and the table, select items for the bulk actions (download, move, delete, favorites), open the
 * details panel, create a folder, upload a sample file and browse Recent, Favorites and Trash. The files are
 * sample data.
 */
export const Default: Story = {
  args: { initialSection: DamSection.Files },
};
