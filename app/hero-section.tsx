// Server-rendered hero. Kept out of the client bundle so the LCP paragraph is
// present in the initial HTML instead of waiting for hydration behind Suspense.
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Shield,
  ArrowRight,
  Sparkles,
  Lock,
  Clock,
} from 'lucide-react'
import { toolsConfig } from '@/lib/tools-config'

const stats = [
  { value: `${toolsConfig.length}`, label: 'entries in the registry', icon: Sparkles },
  { value: '9', label: 'subject groups', icon: Lock },
  { value: '0', label: 'file uploads', icon: Shield },
  { value: 'Local', label: 'processing', icon: Clock },
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Static gradient blobs. The old version used animate-pulse, which kept
          repainting behind the LCP text and cost ~300 ms on throttled mobile. */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl"></div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-[14px] sm:px-6 lg:py-[22px]">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur-sm mb-3">
            <Shield className="h-4 w-4 text-green-400" />
            <span>Utilities That Stay in Your Tab — Nothing to Sign Up For</span>
          </div>

          {/* Main Heading - SEO Optimized */}
          {/* Solid purple instead of bg-clip-text/transparent: Chrome does not
              count transparent text as an LCP candidate, which made the much
              later subheading paragraph the LCP element. */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Free Tools for Files,
            <span className="block mt-2 text-purple-300">
              Right in the Browser
            </span>
          </h1>

          {/* Subheading. Kept short so the H1 remains the largest paint area;
              Chrome otherwise makes this paragraph the LCP element, and its
              text sits behind the hydration long tasks. */}
          <p className="mx-auto mt-3 max-w-xl text-base text-slate-300 sm:text-lg">
            <strong className="text-white">Leyun Tools</strong> — choose a utility, hand it a file, take the result with you.
          </p>

          {/* CTA Buttons */}
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="#tools">
              <Button size="lg" className="gap-2 bg-white text-slate-900 hover:bg-slate-100 px-8">
                Browse the catalog
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="#how-it-works">
              <Button size="lg" variant="outline" className="gap-2 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white px-8">
                See how it works
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex h-[68px] flex-col justify-center rounded-2xl bg-white/5 backdrop-blur-sm p-1.5 sm:h-[88px] sm:p-3">
                <div className="flex items-center justify-center gap-2">
                  <stat.icon className="h-5 w-5 shrink-0 text-purple-400" />
                  <div className="text-2xl sm:text-3xl font-bold">{stat.value}</div>
                </div>
                <div className="mt-1 text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
