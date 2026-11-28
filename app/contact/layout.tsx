import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact Us',
    description: 'Get in touch with Leyun Tools. Report issues, request features, or send us your feedback.',
    openGraph: {
        title: 'Contact Us | Leyun Tools',
        description: 'Get in touch with Leyun Tools. Report issues, request features, or send us your feedback.',
    },
};

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
