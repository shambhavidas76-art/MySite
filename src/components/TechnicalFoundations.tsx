import { skillGroups } from "@/data/skills";

export function TechnicalFoundations() {
  return (
    <section
      id="skills"
      className="py-20 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full bg-[--color-bg] text-[--color-ink]"
    >
      <div className="space-y-3 mb-10">
        <h2 className="font-['Young_Serif',serif] text-3xl sm:text-4xl text-[--color-ink]">
          Technical Foundations
        </h2>
        <p className="text-base sm:text-lg text-[--color-muted] max-w-[58ch]">
          Core competencies and systems evaluated through practical implementation rather than arbitrary percentage meters.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-stretch">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="p-6 sm:p-8 rounded-xl bg-[--color-field-elevated] space-y-4 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-['Young_Serif',serif] text-2xl text-[--color-ink]">
                {group.category}
              </h3>
              <p className="text-sm text-[--color-muted] mt-1 max-w-[50ch]">
                {group.summary}
              </p>
            </div>

            <div className="space-y-3">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="p-3.5 rounded bg-[--color-field] space-y-1"
                >
                  <div className="text-base font-medium text-[--color-ink]">
                    {item.name}
                  </div>
                  <div className="text-sm text-[--color-muted] leading-relaxed max-w-[50ch]">
                    {item.focus}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
