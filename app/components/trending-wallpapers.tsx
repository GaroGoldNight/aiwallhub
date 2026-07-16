import Link from "next/link";
import { ArrowRightIcon, TrendingIcon } from "./icons";

const trendingWallpapers = [
  {
    title: "Neon City Dreams",
    author: "AI Studio",
    gradient: "from-violet-600 via-fuchsia-600 to-indigo-800",
    aspect: "aspect-[3/4]",
    likes: "12.4K",
  },
  {
    title: "Cosmic Horizon",
    author: "StarForge",
    gradient: "from-indigo-600 via-purple-700 to-slate-900",
    aspect: "aspect-[4/5]",
    likes: "9.8K",
  },
  {
    title: "Forest Mist",
    author: "NatureAI",
    gradient: "from-emerald-600 via-teal-700 to-green-900",
    aspect: "aspect-[3/4]",
    likes: "8.2K",
  },
  {
    title: "Chrome Samurai",
    author: "NeoPixel",
    gradient: "from-rose-600 via-red-700 to-zinc-900",
    aspect: "aspect-[4/5]",
    likes: "15.1K",
  },
  {
    title: "Aurora Waves",
    author: "LightField",
    gradient: "from-cyan-500 via-blue-600 to-indigo-900",
    aspect: "aspect-[3/4]",
    likes: "7.6K",
  },
  {
    title: "Golden Realm",
    author: "MythCraft",
    gradient: "from-amber-500 via-orange-600 to-red-900",
    aspect: "aspect-[4/5]",
    likes: "11.3K",
  },
  {
    title: "Midnight Tokyo",
    author: "UrbanGen",
    gradient: "from-fuchsia-600 via-violet-700 to-purple-950",
    aspect: "aspect-[3/4]",
    likes: "18.7K",
  },
  {
    title: "Liquid Abstract",
    author: "FlowState",
    gradient: "from-teal-500 via-violet-600 to-fuchsia-800",
    aspect: "aspect-[4/5]",
    likes: "6.9K",
  },
] as const;

export function TrendingWallpapers() {
  return (
    <section className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-400">
              <TrendingIcon className="size-3.5 text-violet-400" />
              Hot this week
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Trending Wallpapers
            </h2>
            <p className="mt-2 max-w-lg text-sm text-zinc-500 sm:text-base">
              The most downloaded and loved wallpapers from our community.
            </p>
          </div>
          <Link
            href="/trending"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 transition-colors hover:text-violet-300"
          >
            See all trending
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-10 columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
          {trendingWallpapers.map((wallpaper, index) => (
            <Link
              key={wallpaper.title}
              href={`/wallpaper/${index + 1}`}
              className={`group mb-3 block break-inside-avoid overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] transition-all duration-300 hover:border-white/[0.12] hover:shadow-xl hover:shadow-violet-500/5 sm:mb-4 ${wallpaper.aspect}`}
            >
              <div className="relative size-full">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${wallpaper.gradient} transition-transform duration-500 group-hover:scale-105`}
                />
                <div className="absolute inset-0 animate-shimmer bg-gradient-to-tr from-white/0 via-white/5 to-white/0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />

                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                  <h3 className="text-sm font-semibold text-white sm:text-base">
                    {wallpaper.title}
                  </h3>
                  <div className="mt-1 flex items-center justify-between">
                    <p className="text-xs text-zinc-400">{wallpaper.author}</p>
                    <span className="text-xs text-zinc-500">
                      ♥ {wallpaper.likes}
                    </span>
                  </div>
                </div>

                <div className="absolute left-3 top-3 rounded-md bg-black/40 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm sm:text-xs">
                  4K
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
