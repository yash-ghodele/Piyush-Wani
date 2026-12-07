import type { SkillGroupData } from "@/types/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

type SkillGroupProps = {
  group: SkillGroupData;
};

export function SkillGroup({ group }: SkillGroupProps) {
  return (
    <SpotlightCard className="h-full">
      <div className="p-4 sm:p-5">
        <div className="h-px w-8 bg-warm/70 transition-all duration-300 group-hover:w-14" />
        <h3 className="mt-2.5 font-serif text-lg sm:text-xl text-navy">{group.title}</h3>
        <p className="mt-1 text-xs sm:text-sm text-muted-foreground">{group.description}</p>

        <ul className="mt-3 space-y-2.5 border-t border-stone pt-3">
          {group.items.map((skill) => (
            <li key={skill.name} className="flex gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-dark"
              />
              <div>
                <p className="text-sm font-medium text-navy">{skill.name}</p>
                {skill.note ? (
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {skill.note}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </SpotlightCard>
  );
}
