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

import { useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import CheckmarkIcon from "@hcl-software/enchanted-icons-react/carbon/es/checkmark";
import CloseOutlineIcon from "@hcl-software/enchanted-icons-react/carbon/es/close--outline";
import EmailIcon from "@hcl-software/enchanted-icons-react/carbon/es/email";
import FolderIcon from "@hcl-software/enchanted-icons-react/carbon/es/folder";
import IdentificationIcon from "@hcl-software/enchanted-icons-react/carbon/es/identification";
import PhoneIcon from "@hcl-software/enchanted-icons-react/carbon/es/phone";
import { Breadcrumb } from "../../components/Breadcrumb";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { Card, CardSize } from "../../components/Card";
import { Header, HeaderSurface } from "../../components/Header";
import { Link, LinkColor, LinkUnderline } from "../../components/Link";
import { Tab } from "../../components/Tab";
import { Tabs } from "../../components/Tabs";
import { Tag, TagType } from "../../components/Tag";
import { EMPTY_VALUE, SubscriptionStatus } from "./data";
import type { Subscription } from "./data";

// Layout values of the Figma frame with no design token.
const SIDE_COLUMN_WIDTH = 320;
const FIELD_WIDTH = 189;

const DetailTab = {
  Summary: "summary",
  PastRenewals: "past-renewals",
  Activity: "activity",
} as const;

type DetailTabType = (typeof DetailTab)[keyof typeof DetailTab];

interface DetailScreenProps {
  subscription: Subscription;
  /** Called by the back button and the breadcrumbs, which lead to the list. */
  onBack: () => void;
  /** Called by the customer links. */
  onOpenCustomer: () => void;
}

interface FieldGroup {
  title: string;
  fields: { label: string; value: string }[];
}

const summaryGroups = (s: Subscription): FieldGroup[] => [
  {
    title: "Subscription details",
    fields: [
      { label: "Product", value: s.product },
      { label: "How often", value: s.frequency },
      { label: "Next renewal", value: s.nextRenewal },
      { label: "Started on", value: s.startedOn },
      { label: "Cancelled on", value: s.cancelledOn },
      { label: "Channel", value: s.channel },
    ],
  },
  {
    title: "Payment summary",
    fields: [
      { label: "Method", value: s.paymentMethod },
      { label: "Last payment", value: s.lastPayment },
      { label: "Amount per renewal", value: s.amountPerRenewal },
      { label: "Billing address", value: s.billingAddress },
    ],
  },
  {
    title: "Delivery address",
    fields: [
      { label: "Address", value: s.address },
      { label: "City", value: s.city },
      { label: "Country", value: s.country },
      { label: "Delivery method", value: s.deliveryMethod },
    ],
  },
];

const textStyle = (size: "sm" | "md", color: "primary" | "secondary") => ({
  margin: 0,
  fontSize: `var(--type-body-${size}-font-size)`,
  lineHeight: `var(--type-body-${size}-line-height)`,
  color: `var(--color-text-${color})`,
});

/** A small label above its value, as the summary and customer cards show them. */
const FieldText = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--gap-xxxs)",
      minInlineSize: 0,
    }}
  >
    <p style={textStyle("sm", "secondary")}>{label}</p>
    <div style={textStyle("md", "primary")}>{children}</div>
  </div>
);

/** One row of the Customer card: a 16px icon beside a label and value. */
const CustomerField = ({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: "var(--gap-md)" }}>
    <span
      style={{
        display: "flex",
        flexShrink: 0,
        color: "var(--color-text-primary)",
      }}
    >
      {icon}
    </span>
    <FieldText label={label}>{children}</FieldText>
  </div>
);

/** The details of one subscription: a header with breadcrumbs and tabs, a summary card and a side column. */
export const DetailScreen = ({
  subscription,
  onBack,
  onOpenCustomer,
}: DetailScreenProps) => {
  const [tab, setTab] = useState<DetailTabType>(DetailTab.Summary);
  const cancelled = subscription.status === SubscriptionStatus.Cancelled;

  // The demo navigates instead of following the "#" href of a link.
  const go = (action: () => void) => (event: MouseEvent) => {
    event.preventDefault();
    action();
  };

  const breadcrumbs = (
    <Breadcrumbs>
      <Breadcrumb
        href="#"
        showStartIcon
        startIcon={<FolderIcon />}
        linkProps={{ onClick: go(onBack) }}
      >
        All files
      </Breadcrumb>
      <Breadcrumb href="#" linkProps={{ onClick: go(onBack) }}>
        Subfolder 1
      </Breadcrumb>
      <Breadcrumb current>Subfolder 2</Breadcrumb>
    </Breadcrumbs>
  );

  // The Header draws the line under the tabs, so the Tabs skip their own.
  const tabs = (
    <Tabs
      value={tab}
      onValueChange={(value) => setTab(value as DetailTabType)}
      showDivider={false}
    >
      <Tab value={DetailTab.Summary}>Summary</Tab>
      <Tab value={DetailTab.PastRenewals}>Past renewals</Tab>
      <Tab value={DetailTab.Activity}>Activity</Tab>
    </Tabs>
  );

  return (
    <>
      <Header
        surface={HeaderSurface.Canvas}
        label={subscription.id}
        showIcon={false}
        showBreadcrumbs
        breadcrumbs={breadcrumbs}
        onBackClick={onBack}
        showTag
        tag={
          cancelled ? (
            <Tag type={TagType.Neutral} icon={<CloseOutlineIcon />}>
              {subscription.status}
            </Tag>
          ) : (
            <Tag type={TagType.Success} icon={<CheckmarkIcon />}>
              {subscription.status}
            </Tag>
          )
        }
        showActions={false}
        showTabs
        tabs={tabs}
      />

      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "var(--gap-xl)",
          paddingBlockStart: "var(--padding-md)",
          paddingInline: "var(--padding-xl)",
          paddingBlockEnd: "var(--padding-xl)",
        }}
      >
        <div style={{ flex: 1, minInlineSize: 0 }}>
          {tab === DetailTab.Summary ? (
            <Card
              size={CardSize.Large}
              title="Summary"
              description="Subscription, payment, and delivery details"
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--gap-xl)",
                }}
              >
                {summaryGroups(subscription).map((group) => (
                  <section
                    key={group.title}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "var(--gap-md)",
                    }}
                  >
                    <h3
                      style={{
                        margin: 0,
                        fontSize: "var(--type-heading-sm-font-size)",
                        lineHeight: "var(--type-heading-sm-line-height)",
                        fontWeight: "var(--type-heading-sm-font-weight)",
                        color: "var(--color-text-primary)",
                      }}
                    >
                      {group.title}
                    </h3>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "var(--gap-lg)",
                      }}
                    >
                      {group.fields.map((field) => (
                        <div
                          key={field.label}
                          style={{ inlineSize: FIELD_WIDTH }}
                        >
                          <FieldText label={field.label}>
                            {field.value}
                          </FieldText>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </Card>
          ) : (
            // Figma only designs the Summary tab, so the other tabs show a plain card.
            <Card
              size={CardSize.Large}
              title={
                tab === DetailTab.PastRenewals ? "Past renewals" : "Activity"
              }
              description="No demo content has been designed for this tab yet."
            />
          )}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--gap-xl)",
            flexShrink: 0,
            inlineSize: SIDE_COLUMN_WIDTH,
          }}
        >
          <Card size={CardSize.Large} title="Next renewal">
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--gap-md)",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: "var(--type-heading-md-font-size)",
                  lineHeight: "var(--type-heading-md-line-height)",
                  fontWeight: "var(--type-heading-md-font-weight)",
                  color: "var(--color-text-primary)",
                }}
              >
                {subscription.nextRenewal}
              </p>
              <p style={textStyle("md", "secondary")}>
                {cancelled && subscription.cancelledOn !== EMPTY_VALUE
                  ? `No upcoming renewals. Cancelled on ${subscription.cancelledOn}.`
                  : `Renews ${subscription.frequency.toLowerCase()}.`}
              </p>
            </div>
          </Card>

          <Card size={CardSize.Large} title="Customer">
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--gap-md)",
              }}
            >
              <CustomerField icon={<IdentificationIcon />} label="Name">
                <Link
                  href="#"
                  color={LinkColor.Brand}
                  underline={LinkUnderline.Hover}
                  onClick={go(onOpenCustomer)}
                >
                  {subscription.customer}
                </Link>
              </CustomerField>
              <CustomerField icon={<EmailIcon />} label="Email">
                {subscription.email}
              </CustomerField>
              <CustomerField icon={<PhoneIcon />} label="Phone">
                {subscription.phone}
              </CustomerField>
              <CustomerField icon={<IdentificationIcon />} label="Customer ID">
                <Link
                  href="#"
                  color={LinkColor.Brand}
                  underline={LinkUnderline.Hover}
                  onClick={go(onOpenCustomer)}
                >
                  {subscription.customerId}
                </Link>
              </CustomerField>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
};
