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
import { KnowledgeApp } from "./KnowledgeApp";
import { KnowledgeScreen } from "./navigation";

const meta = {
  title: "Patterns/Knowledge/Main-View",
  component: KnowledgeApp,
  tags: ["autodocs"],
  parameters: { layout: "padded", chromatic: { disableSnapshot: true } },
} satisfies Meta<typeof KnowledgeApp>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The Knowledge spaces overview as designed by UI / UX ("All spaces" with its details panel), and a working
 * demo: search, filter by visibility, sort by name, switch between the list and the grid, select spaces for
 * the bulk actions, open the details panel and its tabs, and open a space to reach its page view. Recent,
 * My spaces, Archive, Private and Public filter the same list. The spaces are sample data.
 */
export const Default: Story = {
  args: { initialScreen: KnowledgeScreen.Spaces },
};
