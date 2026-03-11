import { auth0 } from "@/lib/auth0";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await auth0.getSession();
  if (session?.user) {
    redirect("/chat");
  }
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0a0f]">
      {/* Ambient gradient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-violet-500/20 blur-[128px]" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-cyan-500/15 blur-[128px]" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500/10 blur-[96px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-24 text-center">
        {/* Logo */}
        <Image
          src="/logo.svg"
          alt="Token Vault Agent"
          width={120}
          height={120}
          className="mb-8 h-24 w-24 sm:h-28 sm:w-28"
          priority
        />

        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/5 px-4 py-1.5 text-sm text-violet-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500" />
          </span>
          Enterprise-grade security
        </div>

        {/* Hero headline */}
        <h1 className="max-w-4xl text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="bg-gradient-to-r from-white via-violet-200 to-cyan-200 bg-clip-text text-transparent">
            Secure Chat
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-zinc-400 sm:text-xl">
          Connect with your team in real-time. End-to-end encrypted, Auth0
          powered, built for the modern workplace.
        </p>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/auth/login"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-violet-500/40 active:scale-[0.98]"
          >
            <span className="relative z-10">Get started — Log in</span>
            <svg
              className="relative z-10 h-5 w-5 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
          <a
            href="#stats"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-600/50 bg-zinc-800/50 px-8 py-4 text-lg font-medium text-zinc-300 backdrop-blur transition-colors hover:border-zinc-500 hover:bg-zinc-700/50 hover:text-white"
          >
            Learn more
          </a>
        </div>

        {/* Feature pills */}
        <div className="mt-20 flex flex-wrap justify-center gap-3">
          {[
            "Zero-knowledge encryption",
            "Auth0 identity",
            "Real-time sync",
            "Team workspaces",
          ].map((feature) => (
            <span
              key={feature}
              className="rounded-full border border-zinc-700/50 bg-zinc-900/50 px-4 py-2 text-sm text-zinc-400 backdrop-blur"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Social proof / stats */}
        <div
          id="stats"
          className="mt-24 grid w-full max-w-3xl grid-cols-3 gap-8 border-t border-zinc-800 pt-16"
        >
          <div>
            <p className="text-3xl font-bold text-white sm:text-4xl">99.9%</p>
            <p className="mt-1 text-sm text-zinc-500">Uptime SLA</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white sm:text-4xl">256-bit</p>
            <p className="mt-1 text-sm text-zinc-500">Encryption</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white sm:text-4xl">SOC 2</p>
            <p className="mt-1 text-sm text-zinc-500">Compliant</p>
          </div>
        </div>
      </div>
    </div>
  );
}
