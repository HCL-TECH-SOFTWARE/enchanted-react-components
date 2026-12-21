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

/** The screens of the Subscriptions demo. Dashboard and Customers have no UI / UX design yet and show a placeholder. */
export const SubscriptionsScreen = {
  List: "list",
  Detail: "detail",
  Dashboard: "dashboard",
  Customers: "customers",
} as const;

export type SubscriptionsScreenType =
  (typeof SubscriptionsScreen)[keyof typeof SubscriptionsScreen];
