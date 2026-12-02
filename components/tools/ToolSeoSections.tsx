'use client';

import { Check, Lightbulb, HelpCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';

export interface HowToStep {
  title: string;
  body: string;
}

interface ToolSeoSectionsProps {
  title: string;
  features: string[];
  useCases: string[];
  faq: { question: string; answer: string }[];
  steps: HowToStep[];
}

/**
 * SEO copy blocks for tools whose main component does not render them itself.
 * Kept in the same order as ToolShell: features, use cases, how-to, FAQ.
 */
export function ToolSeoSections({
  title,
  features,
  useCases,
  faq,
  steps,
}: ToolSeoSectionsProps) {
  if (!features.length && !useCases.length && !faq.length && !steps.length) return null;

  return (
    <div className="grid gap-12 pt-8 border-t">
      <div className="grid gap-8 md:grid-cols-2">
        {features.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Check className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-semibold">Key Features</h2>
            </div>
            <Card className="p-6">
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 text-muted-foreground">
                    <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        )}

        {useCases.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
                <Lightbulb className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-semibold">Common Use Cases</h2>
            </div>
            <Card className="p-6">
              <ul className="space-y-3">
                {useCases.map((useCase, index) => (
                  <li key={index} className="flex items-start gap-3 text-muted-foreground">
                    <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 flex-shrink-0" />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        )}
      </div>

      {steps.length > 0 && (
        <div className="space-y-6 max-w-3xl mx-auto w-full pt-4">
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-bold tracking-tight">How to Use {title}</h2>
            <p className="text-sm text-muted-foreground">
              Follow these steps in the browser; the file stays in the tab while it is processed.
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {steps.map((step, index) => (
              <li key={index} className="flex gap-3 rounded-lg border p-5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold">
                  {index + 1}
                </span>
                <div className="space-y-1">
                  <h3 className="font-semibold text-sm">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {faq.length > 0 && (
        <div className="space-y-6 max-w-3xl mx-auto w-full">
          <div className="flex items-center gap-2 justify-center pb-2">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
              <HelpCircle className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-semibold text-center">Frequently Asked Questions</h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faq.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-medium">{item.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}
    </div>
  );
}
