import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { aiFilms, getAIFilmBySlug } from "@/content/ai-films";
import { siteConfig } from "@/lib/site";

type AIFilmPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return aiFilms.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: AIFilmPageProps): Promise<Metadata> {
  const { slug } = await params;
  const film = getAIFilmBySlug(slug);

  if (!film) return {};

  return {
    title: `${film.title} | ${siteConfig.name}`,
    description: film.description,
  };
}

export default async function AIFilmPage({ params }: AIFilmPageProps) {
  const { slug } = await params;
  const film = getAIFilmBySlug(slug);

  if (!film) notFound();

  return (
    <article className="bg-editorial-secondary text-light-text">
      <section className="border-b border-light-text/16">
        <div className="page-shell py-16 sm:py-24 lg:py-28">
          <Link
            href="/#ai-films"
            className="editorial-link inline-flex min-h-11 items-center border-b border-light-text/55 pb-1 text-sm font-medium text-light-text transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:min-h-0"
          >
            ← Back to AI Films
          </Link>

          <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(19rem,0.55fr)] lg:gap-20">
            <div className="max-w-3xl">
              <p className="eyebrow text-accent">{film.category}</p>
              <h1 className="mt-5 font-display text-[clamp(3.5rem,8vw,8rem)] font-bold leading-[0.84] tracking-[-0.065em]">
                {film.title}
              </h1>
              <p className="mt-8 text-sm font-medium uppercase tracking-[0.12em] text-light-text/60">{film.brand}</p>
              <p className="mt-10 max-w-2xl text-lg leading-relaxed text-light-text/72 sm:text-xl">{film.description}</p>
              <div className="mt-12 max-w-2xl border-t border-light-text/16 pt-7 sm:mt-14 sm:pt-8">
                <p className="eyebrow text-accent">My contribution</p>
                <p className="mt-4 text-base leading-relaxed text-light-text/72 sm:text-lg">{film.contribution}</p>
              </div>
            </div>

            <div className="justify-self-center lg:justify-self-end">
              <div
                className="overflow-hidden rounded-[1.2rem] bg-deep-ink shadow-[0_1.5rem_4rem_rgba(36,24,17,0.35)]"
                style={{ aspectRatio: film.aspectRatio, width: "min(100%, 29rem)" }}
              >
                <video
                  className="block h-full w-full object-contain"
                  controls
                  playsInline
                  preload="metadata"
                  poster={film.poster}
                  aria-label={`${film.title} full film`}
                >
                  <source src={film.previewVideo} type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
