import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ConnectedFlow } from "./connected-flow";

export function SolutionSection() {
  return (
    <Section aria-labelledby="solution-title">
      <Container>
        <SectionHeading
          id="solution-title"
          eyebrow="How Vantra ERP connects it"
          title={
            <>
              Post once. <span className="text-gradient">Every record follows.</span>
            </>
          }
          description="Sales → Inventory → Accounting → Reporting. Purchases → Inventory → Accounts Payable. Receipts → Cash or Bank → Accounts Receivable. Adjustments → Inventory ledger → Financial records. Choose a flow to see what a single posting does."
        />
        <div className="mt-12">
          <ConnectedFlow />
        </div>
      </Container>
    </Section>
  );
}
