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
  title: "Patterns/Knowledge/Page-View",
  component: KnowledgeApp,
  tags: ["autodocs"],
  parameters: { layout: "padded", chromatic: { disableSnapshot: true } },
} satisfies Meta<typeof KnowledgeApp>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A page of a space as designed by UI / UX ("Guidelines: Office, WFH & Remote" with its page tree), and a
 * working demo: search and open pages in the tree, follow the breadcrumbs back to the spaces, like the page,
 * jump to a section from the contents, and collapse or resize the tree. Only the Guidelines page has a
 * design; the other pages show a placeholder. The content is sample data.
 */
export const Default: Story = {
  args: { initialScreen: KnowledgeScreen.Page },
};
