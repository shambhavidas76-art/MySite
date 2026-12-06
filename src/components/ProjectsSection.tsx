"use client";

import { useState, useEffect } from "react";
import { projects } from "@/data/projects";

interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  github: string;
  year: string;
  category:
    | "AI & Systems"
    | "Tooling & Architecture"
    | "Foundations & DSA";
  featured: boolean;
  highlights: string[];
}

export function ProjectsSection() {
  const [projectList, setProjectList] = useState<Project[]>(projects);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      setProjectList(projects);
      setLoading(false);
    };

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <section
        id="work"
        className="py-20 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full bg-[--color-bg] text-[--color-ink]"
      >
        <div className="flex justify-center pt-16">
          <span className="text-[--color-muted] motion-step-1">Loading projects...</span>
        </div>
      </section>
    );
  }

  return (
    <section
      id="projects"
      className="py-20 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full bg-[--color-bg] text-[--color-ink]"
    >
      <div className="space-y-3 mb-10">
        <h2 className="font-['Young_Serif',serif] text-3xl sm:text-4xl text-[--color-accent]">
          My Projects
        </h2>
        <p className="text-base sm:text-lg text-[--color-muted] max-w-[58ch]">
          A curated collection of engineering projects exploring systems, tooling, and foundational implementations. From AI-powered NLP engines to interactive system-design simulators, each project demonstrates a commitment to clean code, optimal performance, and practical problem-solving.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projectList.map((project) => (
          <div
            key={project.name}
            className="group rounded-2xl overflow-hidden bg-[--color-field-elevated] hover:bg-[--color-field] transition-colors duration-300 cursor-pointer motion-step-2 border border-[--color-field-hover]"
          >
            <div className="p-4 flex items-center justify-between">
              <span className="text-sm font-medium text-[--color-muted]">{project.category}</span>
              <span className="text-xs text-[--color-faint]">{project.year}</span>
            </div>

            <div className="p-5">
              <h3 className="font-['Young_Serif',serif] text-xl text-[--color-accent] line-clamp-1">
                {project.name}
              </h3>

              <p className="text-[--color-muted] leading-relaxed mt-2 line-clamp-3 max-w-[42ch]">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-3">
                {project.tech.slice(0, 4).map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded text-xs font-medium bg-[--color-field] text-[--color-accent]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ripple btn-primary px-4 py-2 rounded text-base font-semibold transition-colors duration-150 inline-flex items-center min-h-[40px]"
                >
                  GitHub Repository
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}