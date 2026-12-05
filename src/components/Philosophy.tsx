import Image from "next/image";
import { personal } from "@/data/personal";

export function Philosophy() {
  return (
    <section
      id="about"
      className="py-20 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full bg-[--color-bg] text-[--color-ink]"
    >
      <div className="space-y-3 mb-10">
        <h2 className="font-['Young_Serif',serif] text-3xl sm:text-4xl text-[--color-ink]">
          Engineering Perspective
        </h2>
        <p className="text-base sm:text-lg text-[--color-muted] max-w-[58ch]">
          On writing correct code, testing invariants, and learning systems from the ground up.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left Column (5 cols): Photograph */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="sr-only">Structural Grounding</h3>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[--color-field-elevated]">
            <Image
              src="/assets/concrete-architecture-doylestown-pa-mercer-museum-5.jpg"
              alt="Concrete architectural structure with arches and durable construction"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 480px"
            />
          </div>
          <div className="text-sm text-[--color-muted]">
            Solid architecture requires understanding structural constraints before building up.
          </div>
        </div>

        {/* Right Column (7 cols): Founder's Letter */}
        <div className="lg:col-span-7 space-y-6 p-6 sm:p-8 rounded-xl bg-[--color-field-elevated]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[--color-accent] text-[--color-accent-ink] flex items-center justify-center font-['Young_Serif',serif] text-lg font-bold">
              SD
            </div>
            <div>
              <h3 className="text-lg font-medium text-[--color-ink]">
                {personal.name}
              </h3>
              <div className="text-sm text-[--color-muted]">
                Undergraduate Engineer · {personal.college}
              </div>
            </div>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-[--color-ink] max-w-[58ch]">
            <p>
              I got into engineering because software gives you zero room to bluff: either your invariants hold under load, or your system panics. Every clean piece of software starts with an honest acknowledgment of what can fail.
            </p>

            <p>
              Most of my time outside university lectures is spent between two ends of the stack. On one end, I solve graph and dynamic programming problems in modern C++, obsessing over asymptotic memory footprints and cache locality. On the other end, I dive into developer tooling protocols like{" "}
              <span className="px-2 py-0.5 rounded bg-[--color-field] text-[--color-accent] font-medium">
                Model Context Protocol (MCP)
              </span>{" "}
              and TypeScript frameworks, exploring how agents and tool schemas communicate at runtime.
            </p>

            <p>
              When I build things, I like breaking them apart first: writing deliberate edge cases, stress testing tokenizer loops in my Tone Sentiment Analyzer, and inspecting how frameworks manage state under asynchronous stress.
            </p>

            <p>
              I am looking for environments where engineers care deeply about foundational correctness, technical depth, and building systems that last.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
