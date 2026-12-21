"use client";

import { useState } from "react";
import { INQUIRY_KINDS, type InquiryKind } from "@/lib/validation";
import { TabPanel, Tabs } from "@/components/ui/tabs";
import { InquiryForm, type InquiryChannels } from "./inquiry-form";

/** "Get software like this" and "Ask a question", as two tabs over the same validated form. */
export function InquiryForms({ channels }: { channels: InquiryChannels }) {
  const [kind, setKind] = useState<InquiryKind>("build");
  return (
    <div>
      <Tabs
        idPrefix="inquiry"
        label="Inquiry form"
        value={kind}
        onChange={setKind}
        className="mb-6"
        items={[
          { id: "build", label: INQUIRY_KINDS.build.tab },
          { id: "question", label: INQUIRY_KINDS.question.tab },
        ]}
      />
      <TabPanel idPrefix="inquiry" activeId={kind}>
        {/* key resets the form when switching, so each form starts with its own defaults */}
        <InquiryForm key={kind} kind={kind} channels={channels} />
      </TabPanel>
    </div>
  );
}
