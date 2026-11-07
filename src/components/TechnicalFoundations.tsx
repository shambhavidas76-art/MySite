import { skillGroups } from "@/data/skills";

export function TechnicalFoundations() {
  return (
    <section id="skills" className="py-20 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full">
      <div className="space-y-3 mb-10">
        <h2 className="font-['Young_Serif',serif] text-3xl sm:text-4xl text-white">
          Technical Foundations
        </h2>
        <p className="text-base sm:text-lg text-[#a69aa3] max-w-[58ch]">
          Core competencies and systems evaluated through practical implementation rather than arbitrary percentage meters.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-stretch">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="p-6 sm:p-8 rounded-xl bg-[#170b13] space-y-4 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-['Young_Serif',serif] text-2xl text-white">
                {group.category}
              </h3>
              <p className="text-sm text-[#a69aa3] mt-1 max-w-[50ch]">
                {group.summary}
              </p>
            </div>

            <div className="space-y-3">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="p-3.5 rounded bg-[#23111f] space-y-1"
                >
                  <div className="text-base font-medium text-white">
                    {item.name}
                  </div>
                  <div className="text-sm text-[#a69aa3] leading-relaxed max-w-[50ch]">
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
