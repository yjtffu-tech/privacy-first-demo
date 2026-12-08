import type { Metadata } from 'next';
import Link from 'next/link';
import {
    Shield,
    Zap,
    Heart,
    Globe,
    Lock,
    Code,
    Users,
    Target,
    ArrowRight,
    Github,
    Scale
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toolsConfig } from '@/lib/tools-config';

export const metadata: Metadata = {
    title: 'About Us',
    description: 'Learn about Leyunke Tools - our mission to provide free, privacy-respecting online tools that process your files entirely in your browser.',
    alternates: { canonical: '/about' },
    openGraph: {
        title: 'About Us | Leyunke Tools',
        description: 'Learn about Leyunke Tools - our mission to provide free, privacy-respecting online tools.',
        images: [{
            url: `/api/og?title=${encodeURIComponent('About Us')}&description=${encodeURIComponent('Free, privacy-respecting online tools that process files in your browser.')}&category=web`,
            width: 1200,
            height: 630,
            alt: 'About Us | Leyunke Tools',
        }],
    },
};

const values = [
    {
        icon: Lock,
        title: 'The device does the work.',
        description: 'Your file is read into page memory. The utilities do not ship the original to a remote converter.',
        color: 'from-green-500 to-emerald-600',
    },
    {
        icon: Zap,
        title: 'Waiting stays short.',
        description: 'Work runs in the browser, so there is no round trip to a server between choosing a file and seeing the output.',
        color: 'from-yellow-500 to-orange-600',
    },
    {
        icon: Heart,
        title: 'Free without a sign-up.',
        description: 'There is no subscription and no account screen in front of the tools.',
        color: 'from-red-500 to-pink-600',
    },
    {
        icon: Code,
        title: 'Inspectable.',
        description: 'The project publishes its dependency licenses and third-party notices for review.',
        color: 'from-brand-500 to-violet-600',
    },
];

const stats = [
    { value: `${toolsConfig.length}`, label: 'entries in the registry' },
    { value: '9', label: 'subject groups' },
    { value: '0', label: 'uploaded file copies' },
    { value: 'Free', label: 'no paid tier' },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative py-20 sm:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-brand-500/5 via-blue-500/5 to-transparent" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-r from-brand-500/20 to-blue-500/20 rounded-full blur-3xl opacity-30" />

                <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-600 to-blue-600 mb-8 shadow-lg shadow-brand-500/25">
                        <Shield className="h-10 w-10 text-white" />
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight sm:text-6xl bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                        About Leyunke Tools
                    </h1>

                    <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                        Small file utilities with one rule: the file you pick stays with you.
                    </p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-16 sm:py-24 bg-muted/30">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="grid gap-12 lg:grid-cols-2 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
                                <Target className="h-4 w-4" />
                                Why this exists
                            </div>
                            <h2 className="text-3xl font-bold sm:text-4xl">
                                Privacy should be the starting point, not a setting
                            </h2>
                            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                                Most converters ask for an upload first. This collection starts somewhere else: the work is done where the file already is, in the browser you opened.
                            </p>
                            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                                Web APIs leave enough room for resizing, splitting, counting and encoding without sending a copy anywhere. That is the whole idea behind the project — useful utilities that never need to read your documents on a remote machine.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-4">
                                <Button asChild>
                                    <Link href="/tools">
                                        Open the tool index
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href="/licenses">
                                        <Github className="mr-2 h-4 w-4" />
                                        Read the notices
                                    </Link>
                                </Button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {stats.map((stat, index) => (
                                <div
                                    key={index}
                                    className="rounded-2xl border bg-card p-6 text-center"
                                >
                                    <div className="text-3xl font-bold bg-gradient-to-r from-brand-600 to-blue-600 bg-clip-text text-transparent">
                                        {stat.value}
                                    </div>
                                    <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold sm:text-4xl">What guides the build</h2>
                        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                            Four commitments run through the collection.
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="group rounded-2xl border bg-card p-6 hover:shadow-lg transition-all duration-300"
                            >
                                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${value.color} mb-4 group-hover:scale-110 transition-transform`}>
                                    <value.icon className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="font-semibold text-lg">{value.title}</h3>
                                <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-16 sm:py-24 bg-muted/30">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold sm:text-4xl">What happens when you use a tool</h2>
                        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                            Three stages, all on your device.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-3">
                        <div className="relative">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                                    1
                                </div>
                                <h3 className="font-semibold">Pick a file.</h3>
                            </div>
                            <p className="text-muted-foreground pl-14">
                                Choosing a file loads it into the browser&apos;s memory. Nothing is sent to a server at this stage.
                            </p>
                        </div>

                        <div className="relative">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                                    2
                                </div>
                                <h3 className="font-semibold">Let the page work.</h3>
                            </div>
                            <p className="text-muted-foreground pl-14">
                                Decoding and edits happen locally. Jobs that would block the interface can be handed to a background worker.
                            </p>
                        </div>

                        <div className="relative">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                                    3
                                </div>
                                <h3 className="font-semibold">Keep the result.</h3>
                            </div>
                            <p className="text-muted-foreground pl-14">
                                The finished file is produced in the browser and downloaded from there. Closing the tab ends the session.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Licensing Section */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gray-900 dark:bg-gray-100 mb-6">
                        <Scale className="h-8 w-8 text-white dark:text-gray-900" />
                    </div>

                    <h2 className="text-3xl font-bold sm:text-4xl">Licensing and notices</h2>

                    <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                        The collection is built on open-source components. A separate notices page sets out the licenses and third-party attributions that apply to the tools and their dependencies.
                    </p>

                    <div className="mt-8">
                        <Button size="lg" variant="outline" asChild>
                            <Link href="/licenses">
                                <Scale className="mr-2 h-5 w-5" />
                                View licenses and notices
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 sm:py-24 bg-gradient-to-r from-brand-600 to-blue-600">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
                    <Globe className="h-12 w-12 text-white/80 mx-auto mb-6" />
                    <h2 className="text-3xl font-bold text-white sm:text-4xl">
                        Ready to try one?
                    </h2>
                    <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
                        Convert a picture, work on a PDF, or check a hash — the file stays in your tab throughout.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Button size="lg" variant="secondary" asChild>
                            <Link href="/tools">
                                Browse the tool index
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white/10" asChild>
                            <Link href="/contact">
                                <Users className="mr-2 h-5 w-5" />
                                Contact us
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
