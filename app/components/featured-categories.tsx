import Link from "next/link";
import { ArrowRightIcon } from "./icons";

const categories = [
  {
    name: "Nature",
    count: "124K",
    gradient: "from-emerald-500/80 via-teal-600/60 to-green-900/80",
    accent: "bg-emerald-400/20",
  },
  {
    name: "Cyberpunk",
    count: "89K",
    gradient: "from-fuchsia-500/80 via-violet-600/60 to-cyan-900/80",
    accent: "bg-fuchsia-400/20",
  },
  {
    name: "Space",
    count: "156K",
    gradient: "from-indigo-500/80 via-purple-700/60 to-slate-900/80",
    accent: "bg-indigo-400/20",
  },
  {
    name: "Anime",
    count: "203K",
    gradient: "from-pink-500/80 via-rose-600/60 to-purple-900/80",
    accent: "bg-pink-400/20",
  },
  {
    name: "Cars",
    count: "67K",
    gradient: "from-red-500/80 via-orange-600/60 to-zinc-900/80",
    accent: "bg-red-400/20",
  },
  {
    name: "Fantasy",
    count: "98K",
    gradient: "from-amber-500/80 via-yellow-600/60 to-violet-900/80",
    accent: "bg-amber-400/20",
  },
  {
    name: "Minimal",
    count: "45K",
    gradient: "from-zinc-400/60 via-zinc-600/40 to-zinc-900/80",
    accent: "bg-zinc-400/20",
  },
  {
    name: "Abstract",
    count: "112K",
    gradient: "from-violet-500/80 via-blue-500/60 to-teal-900/80",
    accent: "bg-violet-400/20",
  },
] as const;

export function FeaturedCategories() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Featured Categories
            </h2>
            <p className="mt-2 max-w-lg text-sm text-zinc-500 sm:text-base">
              Browse curated collections of AI-generated art across every style
              and mood.
            </p>
          </div>
          <Link
            href="/categories"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 transition-colors hover:text-violet-300"
          >
            View all categories
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/categories/${category.name.toLowerCase()}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] transition-all duration-300 hover:border-white/[0.12] hover:shadow-xl hover:shadow-violet-500/5"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.gradient} transition-transform duration-500 group-hover:scale-105`}
              />
              <div
                className={`absolute -right-4 -top-4 size-24 rounded-full ${category.accent} blur-2xl`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="text-base font-semibold text-white sm:text-lg">
                  {category.name}
                </h3>
                <p className="mt-0.5 text-xs text-zinc-400 sm:text-sm">
                  {category.count} wallpapers
                </p>
              </div>

              <div className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full border border-white/10 bg-black/30 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 sm:right-4 sm:top-4">
                <ArrowRightIcon className="size-3.5 text-white" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
