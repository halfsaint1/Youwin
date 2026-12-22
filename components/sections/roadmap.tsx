import { roadmap } from "@/lib/content";
export function Roadmap() {
  return (
    <section className="bg-cream">
      <div className="container-site section-pad">
        <h2 className="text-heading">We’re With You Every Step</h2>
        <ol className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {roadmap.map((s, i) => (
            <li className="border-t border-brand/40 pt-5" key={s.step}>
              <span className="text-brand font-semibold">{i + 1} / 4</span>
              <h3 className="font-semibold text-xl mt-3">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {s.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
