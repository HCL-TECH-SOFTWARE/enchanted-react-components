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

import { AvatarColor } from "../../components/Avatar";
import type { AvatarColorType } from "../../components/Avatar";

// Illustrative sample data for the Subscriptions demo screens, not real customers, orders or payments.
// The list rows and the SUB-10424 details come from the Figma examples; the other fields of each
// subscription are filled in so every row can open a details screen.

/** Status of a subscription. */
export const SubscriptionStatus = {
  Active: "Active",
  Cancelled: "Cancelled",
} as const;

export type SubscriptionStatusType =
  (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus];

/** Status choices of the list filter. */
export const StatusFilter = {
  All: "All",
  Active: SubscriptionStatus.Active,
  Cancelled: SubscriptionStatus.Cancelled,
} as const;

export type StatusFilterType = (typeof StatusFilter)[keyof typeof StatusFilter];

export const EMPTY_VALUE = "\u2013";

export interface Subscription {
  id: string;
  customer: string;
  initials: string;
  color: AvatarColorType;
  customerId: string;
  email: string;
  phone: string;
  product: string;
  status: SubscriptionStatusType;
  frequency: string;
  /** `EMPTY_VALUE` when there is no upcoming renewal. */
  nextRenewal: string;
  startedOn: string;
  /** `EMPTY_VALUE` while the subscription is not cancelled. */
  cancelledOn: string;
  channel: string;
  paymentMethod: string;
  lastPayment: string;
  amountPerRenewal: string;
  billingAddress: string;
  address: string;
  city: string;
  country: string;
  deliveryMethod: string;
}

const COMMON = {
  phone: "+1 555 0100",
  startedOn: "Jan 10, 2026",
  cancelledOn: EMPTY_VALUE,
  channel: "Ruby EU",
  paymentMethod: "Visa ending 1881",
  lastPayment: "Oct 10, 2026 \u00b7 Paid",
  amountPerRenewal: "$18.00",
  billingAddress: "Same as delivery",
  address: "10 Market Street",
  city: "Austin, TX 78701",
  country: "United States",
  deliveryMethod: "Standard shipping",
};

const active = (
  fields: Pick<
    Subscription,
    | "id"
    | "customer"
    | "initials"
    | "color"
    | "customerId"
    | "email"
    | "product"
  >
): Subscription => ({
  ...COMMON,
  ...fields,
  status: SubscriptionStatus.Active,
  frequency: "Monthly",
  nextRenewal: "Jan 28, 2027",
});

/** The first subscription, the fallback of the details screen. */
export const DEFAULT_SUBSCRIPTION: Subscription = active({
  id: "SUB-10421",
  customer: "Jordan Smith",
  initials: "JS",
  color: AvatarColor.Indigo,
  customerId: "C-63007",
  email: "jordan.smith@example.com",
  product: "Oasis Daily Contact Lenses - Soft 16130663",
});

export const SUBSCRIPTIONS: Subscription[] = [
  DEFAULT_SUBSCRIPTION,
  active({
    id: "SUB-10423",
    customer: "Mei Lin",
    initials: "ML",
    color: AvatarColor.Lime,
    customerId: "C-63009",
    email: "mei.lin@example.com",
    product:
      "Oasis 2 week soft lenses, 6, BC 8.4 millimeters, DIA 14 millimeters, -11.5 diopters",
  }),
  // The cancelled subscription of the Figma details screen. It is hidden by the default "Active" filter.
  {
    ...COMMON,
    id: "SUB-10424",
    customer: "Lucas Martin",
    initials: "LM",
    color: AvatarColor.Purple,
    customerId: "C-63011",
    email: "lucas.martin@example.com",
    product: "Razor blades",
    status: SubscriptionStatus.Cancelled,
    frequency: "Quarterly",
    nextRenewal: EMPTY_VALUE,
    cancelledOn: "Jan 8, 2027",
  },
  active({
    id: "SUB-10425",
    customer: "Aisha Khan",
    initials: "AK",
    color: AvatarColor.Teal,
    customerId: "C-63012",
    email: "aisha.khan@example.com",
    product: "Oasis for Astigmatism 2 Week Lenses Soft",
  }),
  active({
    id: "SUB-10427",
    customer: "Sofia Rossi",
    initials: "SR",
    color: AvatarColor.Red,
    customerId: "C-63014",
    email: "sofia.rossi@example.com",
    product:
      "Oasis Comfort Plus one-day contact lenses, soft, 90 pieces, BC 8.7 mm, DIA 14.0 mm, -4.25 diopters",
  }),
  active({
    id: "SUB-10428",
    customer: "James Lee",
    initials: "JL",
    color: AvatarColor.Yellow,
    customerId: "C-63015",
    email: "james.lee@example.com",
    product:
      "Oasis one-day contact lenses, soft, 90 pieces, BC 8.7 mm, DIA 14.0 mm, -4.25 diopters",
  }),
  active({
    id: "SUB-10430",
    customer: "Omar Haddad",
    initials: "OH",
    color: AvatarColor.Blue,
    customerId: "C-63017",
    email: "omar.haddad@example.com",
    product: "Oasis Daily Contact Lenses - Soft 16130645",
  }),
];
