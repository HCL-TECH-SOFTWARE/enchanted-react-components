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
import { SubscriptionsScreen } from "./navigation";
import { SubscriptionsApp } from "./SubscriptionsApp";

const meta = {
  title: "Patterns/Subscriptions/Main-View",
  component: SubscriptionsApp,
  tags: ["autodocs"],
  parameters: { layout: "padded", chromatic: { disableSnapshot: true } },
} satisfies Meta<typeof SubscriptionsApp>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The Subscriptions overview as designed by UI / UX, and a working demo: search, the status filter and its
 * chip, the list and grid views, sorting and paging all respond, and opening a row (or Back from there)
 * moves between this screen and the details. The rows are sample data.
 */
export const Default: Story = {
  args: { initialScreen: SubscriptionsScreen.List },
};
