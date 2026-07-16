import Link from "next/link";
import { ArrowRightIcon, SparklesIcon } from "./icons";
import { GradientBlobs } from "./gradient-blobs";

export function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden pt-16">
      <GradientBlobs />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-zinc-400 backdrop-blur-sm">
            <SparklesIcon className="size-4 text-violet-400" />
            <span>Powered by next-gen AI models</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Discover Stunning
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
              AI Wallpapers
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg md:text-xl">
            Millions of AI-generated wallpapers for desktop, mobile, ultrawide
            and AMOLED.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/explore"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-black transition-all hover:bg-zinc-100 sm:w-auto"
            >
              Explore Wallpapers
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/generate"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.08] sm:w-auto"
            >
              <SparklesIcon className="size-4 text-violet-400" />
              Generate AI Wallpaper
            </Link>
          </div>

          <dl className="mt-16 grid grid-cols-3 gap-4 border-t border-white/[0.06] pt-10 sm:gap-8">
            {[
              { value: "2M+", label: "Wallpapers" },
              { value: "50+", label: "Categories" },
              { value: "4K", label: "Ultra HD" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs text-zinc-500 sm:text-sm">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
