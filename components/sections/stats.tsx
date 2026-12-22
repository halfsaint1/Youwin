import { GraduationCap, Globe2, Stamp, Smile } from "lucide-react";
import { stats } from "@/lib/content";
const symbols = [GraduationCap, Stamp, Globe2, Smile];
export function Stats({
  withDescriptions = false,
}: {
  withDescriptions?: boolean;
}) {
  return (
    <section className="border-b bg-cream" aria-label="Our results">
      <dl className="container-site results">
        {stats.map((s, i) => {
          const Icon = symbols[i];
          return (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>
                <Icon strokeWidth={1.45} aria-hidden />
                {s.value}
                {s.suffix}
              </dd>
              {withDescriptions && (
                <dd className="mt-3 max-w-56 text-sm text-muted-foreground">
                  {s.description}
                </dd>
              )}
            </div>
          );
        })}
      </dl>
    </section>
  );
}
