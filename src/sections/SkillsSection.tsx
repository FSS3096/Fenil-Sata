import { lazy, Suspense, useMemo } from "react";
import { GlassPanel } from "../components/GlassPanel";
import { SectionHeader } from "../components/SectionHeader";
import { skills as skillStrengths } from "../data/portfolio";
import { useLens } from "../lens/lensContext";

const SkillGalaxyScene = lazy(() =>
  import("../scenes/SkillGalaxyScene").then((module) => ({
    default: module.SkillGalaxyScene
  }))
);

const GALAXY_MAX = 30;
const strengthOf = new Map(skillStrengths.map((skill) => [skill.label.toLowerCase(), skill.strength]));

export function SkillsSection() {
  const { lens } = useLens();

  // The galaxy takes a few skills from each group in turn, so every group stays represented and it never crowds.
  const galaxySkills = useMemo(() => {
    const picked: { label: string; group: string; strength: number }[] = [];
    const seen = new Set<string>();

    for (let round = 0; picked.length < GALAXY_MAX; round++) {
      let added = false;

      for (const { group, items } of lens.skills) {
        const label = items[round];

        if (label && !seen.has(label) && picked.length < GALAXY_MAX) {
          seen.add(label);
          picked.push({ label, group, strength: strengthOf.get(label.toLowerCase()) ?? 0.82 });
          added = true;
        }
      }

      if (!added && round > 40) break;
    }

    return picked;
  }, [lens]);

  return (
    <section className="section skills-section" id="skills">
      <SectionHeader
        index="04"
        label="Skills Galaxy"
        title="A product brain with enough technical gravity to ship."
        copy="Product strategy at the center, engineering and tools in orbit, and communication as the force that keeps a team moving."
      />

      <div className="skills-layout">
        <GlassPanel className="skills-copy">
          {lens.skills.map(({ group, items }) => (
            <div key={`${lens.id}-${group}`}>
              <h3>{group}</h3>
              <div className="skill-chip-row" data-stagger="pop">
                {items.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>
            </div>
          ))}
        </GlassPanel>

        <div className="skills-visual">
          <Suspense fallback={<div className="skill-galaxy skill-galaxy-fallback" />}>
            <SkillGalaxyScene skills={galaxySkills} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
