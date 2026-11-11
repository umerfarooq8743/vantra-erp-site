"use client";

import { useState } from "react";
import type { InquiryKind } from "@/lib/validation";
import { TabPanel, Tabs } from "@/components/ui/tabs";
import { InquiryForm, type InquiryChannels } from "./inquiry-form";

/** Request a Demo and Contact Sales, as two tabs over the same validated form. */
export function InquiryForms({ channels }: { channels: InquiryChannels }) {
  const [kind, setKind] = useState<InquiryKind>("demo");
  return (
    <div>
      <Tabs
        idPrefix="inquiry"
        label="Inquiry form"
        value={kind}
        onChange={setKind}
        className="mb-6"
        items={[
          { id: "demo", label: "Request a Demo" },
          { id: "sales", label: "Contact Sales" },
        ]}
      />
      <TabPanel idPrefix="inquiry" activeId={kind}>
        {/* key resets the form when switching, so each form starts with its own defaults */}
        <InquiryForm key={kind} kind={kind} channels={channels} />
      </TabPanel>
    </div>
  );
}
