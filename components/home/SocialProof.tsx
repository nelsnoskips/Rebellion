import { Reveal } from "@/components/ui/Reveal";
import { Bloom, BrushRule, InkSplatter } from "@/components/ui/Artwork";

/* Real, attributed guest and press language only (blueprint §07). The build
   shipped with sample quotes here; they came off the live site on 26 Dec 2026
   because they read as real reviews. Add genuine quotes, with the guest's or
   outlet's permission, and the section shows again by itself. */
const quotes: { quote: string; source: string }[] = [];

export function SocialProof() {
  if (quotes.length === 0) return null;

  return (
    <section className="paper-grain relative overflow-hidden bg-bone">
      <Bloom
        variant="a"
        opacity={45}
        className="-top-40 right-[4%] h-[440px] w-[480px] text-wash-coral"
      />
      <InkSplatter
        variant="b"
        opacity={10}
        className="-bottom-10 left-[30%] hidden h-44 w-44 text-oxblood md:block"
      />
      <div className="relative px-6 py-20 md:px-10">
        <Reveal>
          <p className="micro text-oxblood">In their words</p>
        </Reveal>
        <ul className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
          {quotes.map((q, i) => (
            <Reveal as="li" key={q.source} index={i}>
              <figure>
                <BrushRule
                  variant={(i % 3) as 0 | 1 | 2}
                  className="mb-6 h-2.5 w-16 text-oxblood"
                />
                <blockquote className="display-soft text-[clamp(1.25rem,1.9vw,1.6rem)]">
                  {q.quote}
                </blockquote>
                <figcaption className="micro mt-5 text-ink-mute">
                  {q.source}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
