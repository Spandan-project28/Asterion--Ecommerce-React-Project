import React from 'react'

const Title = () => {
  return (
    <div className="max-w-lg space-y-6 text-white">
      {/* Brand Mark */}
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-white/60" />
        <span className="text-xs font-medium uppercase tracking-[0.35em] text-white/90">
          Asterion
        </span>
      </div>

      {/* Main Heading */}
      <h1 className="text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl">
        Timeless essentials, curated for you.
      </h1>

      {/* Description */}
      <p className="max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
        Sign in to manage your orders, access saved collections, and receive
        priority invitations to seasonal releases.
      </p>

      {/* Subtle Brand Highlights */}
      <div className="flex items-center gap-5 pt-2 text-xs tracking-wide text-zinc-400">
        <span>Express Global Shipping</span>
        <span className="h-3 w-px bg-white/20" />
        <span>Complimentary Returns</span>
      </div>
    </div>
  )
}

export default Title