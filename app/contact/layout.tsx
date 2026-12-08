import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact Us',
    description: 'Get in touch with leyunke Tools. Report issues, request features, or send us your feedback.',
    alternates: { canonical: '/contact' },
    openGraph: {
        title: 'Contact Us | leyunke Tools',
        description: 'Get in touch with leyunke Tools. Report issues, request features, or send us your feedback.',
        images: [{
            url: `/api/og?title=${encodeURIComponent('Contact Us')}&description=${encodeURIComponent('Report issues, request features, or send us your feedback.')}&category=web`,
            width: 1200,
            height: 630,
            alt: 'Contact Us | leyunke Tools',
        }],
    },
};

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
