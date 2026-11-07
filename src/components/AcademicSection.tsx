import Image from "next/image";
import { personal } from "@/data/personal";

export function AcademicSection() {
  return (
    <section id="academics" className="py-20 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full">
      <div className="space-y-3 mb-10">
        <h2 className="font-['Young_Serif',serif] text-3xl sm:text-4xl text-white">
          Academic Standing & Record
        </h2>
        <p className="text-base sm:text-lg text-[#a69aa3] max-w-[58ch]">
          Sustained performance in foundational computer science coursework, mathematical foundations, and software systems at {personal.college}.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (5 cols): Standing & Campus Photo */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="sr-only">Academic Evaluation</h3>
          <div className="p-6 rounded-xl bg-[#170b13] space-y-3">
            <div className="font-['Young_Serif',serif] text-4xl text-white">
              {personal.cgpa} / 10.0
            </div>
            <div className="text-sm text-[#ff488b] font-medium">
              Cumulative Grade Point Average
            </div>
            <p className="text-sm text-[#a69aa3] leading-relaxed max-w-[50ch]">
              Consistently ranking in the top percentiles of the engineering cohort.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#170b13] space-y-3">
            <div className="text-base text-white font-medium">
              Semester Breakdown
            </div>
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between text-base">
                <span className="text-[#a69aa3]">Semester 1 SGPA</span>
                <span className="text-white font-medium font-['Young_Serif',serif] text-xl text-[#ff488b]">
                  {personal.sem1} (Perfect Score)
                </span>
              </div>
              <div className="flex items-center justify-between text-base">
                <span className="text-[#a69aa3]">Semester 2 SGPA</span>
                <span className="text-white font-medium font-['Young_Serif',serif] text-xl">
                  {personal.sem2}
                </span>
              </div>
            </div>
          </div>

          {/* Academic Library Photograph */}
          <div className="space-y-2 pt-2">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#170b13]">
              <Image
                src="/assets/architecture-and-design-library-vuw-pa01.jpg"
                alt="Architecture and design academic library space"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
            </div>
            <div className="text-sm text-[#a69aa3]">
              Academic research and independent study space.
            </div>
          </div>
        </div>

        {/* Right Column (7 cols): Analytical Coursework Syllabus */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-[#170b13] space-y-6">
          <div className="space-y-2">
            <h3 className="font-['Young_Serif',serif] text-2xl text-white">
              Core Coursework & Analytical Focus
            </h3>
            <p className="text-base text-[#ffffff] leading-relaxed max-w-[58ch]">
              Academic preparation emphasizes discrete mathematics, data structure analysis, operating systems fundamentals, and relational database architecture.
            </p>
          </div>

          {/* Editorial Syllabus List (Breaks repetitive card pattern) */}
          <div className="space-y-4 pt-2">
            {[
              {
                title: "Data Structures & Algorithms",
                note: "Asymptotic complexity analysis, dynamic programming, disjoint sets, and graph theory.",
              },
              {
                title: "Object-Oriented Programming",
                note: "SOLID principles, encapsulation hierarchies, and design patterns in Java and C++.",
              },
              {
                title: "Database Management Systems",
                note: "Relational schema normalization, indexing structures, and transaction concurrency.",
              },
              {
                title: "Operating Systems & Architecture",
                note: "Process synchronization, memory paging, caching, and kernel abstraction layers.",
              },
            ].map((c) => (
              <div key={c.title} className="p-4 rounded bg-[#23111f] space-y-1">
                <div className="text-base font-medium text-white">{c.title}</div>
                <div className="text-sm text-[#a69aa3] leading-relaxed max-w-[54ch]">{c.note}</div>
              </div>
            ))}
          </div>

          <div className="pt-2 text-sm text-[#a69aa3]">
            Verified official transcripts available upon formal recruiter or institutional inquiry.
          </div>
        </div>
      </div>
    </section>
  );
}
