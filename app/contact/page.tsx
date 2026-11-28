'use client';

import Link from 'next/link';
import { MessageSquare, Bug, Lightbulb, HelpCircle, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CONTACT_EMAIL } from '@/lib/site-config';

const contactMethods = [
  {
    icon: Bug,
    title: 'Report a Bug',
    description: 'Found something broken? Email us the tool name, browser and steps to reproduce.',
    subject: 'Bug report',
    buttonText: 'Report Bug',
    color: 'from-red-500 to-orange-600',
  },
  {
    icon: Lightbulb,
    title: 'Request a Feature',
    description: 'Have an idea for a new tool or improvement? We would love to hear it.',
    subject: 'Feature request',
    buttonText: 'Request Feature',
    color: 'from-yellow-500 to-amber-600',
  },
  {
    icon: HelpCircle,
    title: 'Ask a Question',
    description: 'Need help or have a general question about a tool? Write to us.',
    subject: 'Question',
    buttonText: 'Ask Question',
    color: 'from-blue-500 to-cyan-600',
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 mb-6">
              <MessageSquare className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Contact Us</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Questions, bug reports or feature requests: email {CONTACT_EMAIL}.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mb-12 block p-8 rounded-2xl border bg-card hover:bg-muted/50 transition-all duration-300 group"
          >
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-600 flex-shrink-0">
                <Mail className="h-10 w-10 text-white" />
              </div>
              <div className="text-center sm:text-left flex-1">
                <h2 className="text-2xl font-bold group-hover:text-primary transition-colors">Email Us</h2>
                <p className="mt-2 text-muted-foreground">We read every message and reply in English.</p>
                <div className="mt-4 font-medium text-primary">{CONTACT_EMAIL}</div>
              </div>
            </div>
          </a>

          <h2 className="text-2xl font-bold text-center mb-8">How Can We Help?</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {contactMethods.map((method) => (
              <div key={method.title} className="rounded-2xl border bg-card p-6 flex flex-col">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${method.color} mb-4`}>
                  <method.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-lg">{method.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{method.description}</p>
                <Button variant="outline" className="mt-4 w-full gap-2" asChild>
                  <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(method.subject)}`}>
                    {method.buttonText}
                    <Mail className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 rounded-2xl bg-muted/50 border">
            <h3 className="font-semibold mb-3">Before You Write</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span>Include the tool name and browser you used.</span></li>
              <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span>For bugs, include steps to reproduce the issue.</span></li>
              <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span>For feature requests, explain the use case and benefits.</span></li>
              <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span>Never email us passwords or private keys.</span></li>
            </ul>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground mb-4">Looking for more information?</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/privacy-policy" className="text-sm text-primary hover:underline">Privacy Policy</Link>
              <span className="text-muted-foreground">•</span>
              <Link href="/terms-of-service" className="text-sm text-primary hover:underline">Terms of Service</Link>
              <span className="text-muted-foreground">•</span>
              <Link href="/about" className="text-sm text-primary hover:underline">About Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
