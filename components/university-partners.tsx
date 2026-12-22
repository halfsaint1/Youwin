import Image from "next/image";
import type { UniversityPartner } from "@/lib/destination-guides";
export function UniversityPartners({
  partners,
}: {
  partners: UniversityPartner[];
}) {
  const entries = Array.from(
    new Map(partners.map((p) => [p.domain, p])).values(),
  );
  if (!entries.length) return null;
  function list(items: UniversityPartner[]) {
    return (
      <ul className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((p) => (
          <li
            className="flex flex-col items-center text-center py-4 gap-3 text-sm font-medium"
            key={p.domain}
          >
            <div className="relative w-full max-w-36 h-14">
              <Image
                src={p.logo}
                alt=""
                fill
                unoptimized
                className="object-contain mix-blend-multiply"
              />
            </div>
            {p.name}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <section className="bg-cream">
      <div className="container-site section-pad">
        <h2 className="text-heading mb-8">Our University Partners</h2>
        {list(entries.slice(0, 8))}
        {entries.length > 8 && (
          <details className="mt-5 border-t">
            <summary className="py-5 text-brand font-semibold">
              More universities ({entries.length - 8})
            </summary>
            {list(entries.slice(8))}
          </details>
        )}
      </div>
    </section>
  );
}
