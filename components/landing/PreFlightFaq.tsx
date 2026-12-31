import { ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RailSection } from "./RailSection";

const FAQS = [
  {
    id: "q1",
    q: "Are my tokens stored in a database?",
    a: "Never. Repo Manager is fully stateless using Better Auth encrypted JWE session cookies and AES-256-GCM encrypted OAuth account cookies.",
  },
  {
    id: "q2",
    q: "Can client-side JavaScript read my GitHub token?",
    a: "No. Every GitHub call—listing repos, toggling visibility, archiving, and deleting—runs exclusively inside Next.js server routes.",
  },
  {
    id: "q3",
    q: "Does this work with organization repositories?",
    a: "Yes. Every mutation targets full_name (owner/repo) rather than assuming your personal username, and surfaces GitHub permission errors per repo.",
  },
  {
    id: "q4",
    q: "Why does OAuth request delete_repo?",
    a: "GitHub requires delete_repo to remove repositories via REST API. You can revoke access anytime from GitHub Settings → Applications.",
  },
] as const;

export function PreFlightFaq() {
  return (
    <RailSection index="04" label="Pre-Flight" withHatchDivider>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">
              Before you authorize
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              Straight answers on scopes, stateless cookies, and revocation.
            </p>
            <a
              href="https://github.com/settings/applications"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-accent-op hover:underline"
            >
              Revoke OAuth anytime on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-8">
          <Accordion type="single" collapsible className="border-t border-hairline">
            {FAQS.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="border-b border-hairline"
              >
                <AccordionTrigger className="py-4 text-left text-sm font-medium hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </RailSection>
  );
}
