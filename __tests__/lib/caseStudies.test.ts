import { caseStudies, caseStudyFor, caseStudyPath, hasCaseStudy } from "@/lib/caseStudies";
import { projects } from "@/lib/projects";

describe("case studies", () => {
  it("each belongs to a project, and no project has two", () => {
    const slugs = caseStudies.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(projects.map((p) => p.slug)).toContain(slug);
  });

  it("each has something to say in every part of the page", () => {
    for (const study of caseStudies) {
      expect(study.lede).not.toBe("");
      for (const list of [study.facts, study.overview, study.parts.items, study.goals, study.decisions, study.tradeoffs, study.shipping]) {
        expect(list.length).toBeGreaterThan(0);
      }
      for (const decision of study.decisions) expect(decision.body.length).toBeGreaterThan(0);
    }
  });

  it("names repository files as plain relative paths, so they can be linked", () => {
    for (const study of caseStudies) {
      for (const file of study.decisions.flatMap((d) => d.files ?? [])) {
        expect(file).toMatch(/^[\w.-]+(\/[\w.-]+)*$/);
      }
    }
  });

  it("finds a study with its project by slug, and nothing for a project without one", () => {
    const found = caseStudyFor("mashle");
    expect(found?.project.name).toBe("Mashle");
    expect(found?.study.slug).toBe("mashle");
    expect(caseStudyFor("dawa")).toBeUndefined();
    expect(caseStudyFor("no-such-project")).toBeUndefined();
  });

  it("says which projects have one and where it lives", () => {
    expect(hasCaseStudy("mashle")).toBe(true);
    expect(hasCaseStudy("dawa")).toBe(false);
    expect(caseStudyPath("mashle")).toBe("/projects/mashle");
  });
});
