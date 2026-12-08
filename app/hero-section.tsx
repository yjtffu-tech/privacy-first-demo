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
import { toolsConfig, toolCategories } from '@/lib/tools-config'

const stats = [
  { value: `${toolsConfig.length}`, label: 'entries in the registry', icon: Sparkles },
  { value: `${toolCategories.length}`, label: 'subject groups', icon: Lock },
  { value: '0', label: 'file uploads', icon: Shield },
  { value: 'Local', label: 'processing', icon: Clock },
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0a0000] via-[#470000] to-[#0a0000] text-white">
      {/* Static gradient blobs. Kept static on purpose: an earlier animate-pulse
          version kept repainting behind the LCP text and cost ~300 ms on
          throttled mobile, so no animation here. No mix-blend-screen: the
          parent opacity-50 creates a stacking context, so blending would only
          affect blobs against each other, never the gradient underneath. */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-red-600 blur-3xl sm:h-96 sm:w-96"></div>
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-orange-500 blur-3xl sm:h-96 sm:w-96"></div>
        <div className="absolute -bottom-20 left-1/4 h-64 w-64 rounded-full bg-rose-500 blur-3xl sm:h-96 sm:w-96"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-[14px] sm:px-6 lg:py-[22px]">
        <div className="text-center">
          {/* Badge */}
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm">
            <Shield className="h-4 w-4 text-emerald-300" />
            <span>Utilities That Stay in Your Tab — Nothing to Sign Up For</span>
          </div>

          {/* Main Heading - SEO Optimized */}
          {/* Solid red instead of bg-clip-text/transparent: Chrome does not
              count transparent text as an LCP candidate, which made the much
              later subheading paragraph the LCP element. */}
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Free Tools for Files,
            <span className="block mt-2 text-red-300">
              Right in the Browser
            </span>
          </h1>

          {/* Subheading. Kept short so the H1 remains the largest paint area;
              Chrome otherwise makes this paragraph the LCP element, and its
              text sits behind the hydration long tasks. */}
          <p className="mx-auto mt-3 max-w-xl text-base text-red-100/80 sm:text-lg">
            <strong className="text-white">Leyunke Tools</strong> — PDF, image, video, audio and text utilities in one place. Pick one, hand it a file, take the result with you.
          </p>

          {/* CTA Buttons */}
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="gap-2 bg-white px-8 text-[#470000] hover:bg-red-50">
              <Link href="#tools">
                Browse the catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="gap-2 border-white/30 bg-transparent px-8 text-white hover:bg-white/10 hover:text-white">
              <Link href="#how-it-works">
                See how it works
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex h-[68px] flex-col justify-center rounded-2xl border border-red-400/10 bg-red-950/40 p-1.5 sm:h-[88px] sm:p-3">
                <div className="flex items-center justify-center gap-2">
                  <stat.icon className="h-5 w-5 shrink-0 text-red-400" />
                  <div className="text-2xl sm:text-3xl font-bold">{stat.value}</div>
                </div>
                <div className="mt-1 text-xs text-red-100/80 sm:text-sm sm:text-red-200/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
