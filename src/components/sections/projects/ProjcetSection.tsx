import { EyeIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "Portrait Photography",
    category: "Photography",
    description:
      "Koleksi karya portrait dengan pendekatan visual yang fokus pada emosi, pencahayaan, dan karakter subjek.",
    image: "/images/projects/project-1.jpg",
    tech: ["Lightroom", "Photoshop", "Creative Direction"],
    href: "/categories/photography",
  },
  {
    id: 2,
    title: "UI/UX Exploration",
    category: "Design",
    description:
      "Eksplorasi tampilan antarmuka modern dengan pendekatan clean layout, hierarchy, dan pengalaman pengguna yang kuat.",
    image: "/images/projects/project-2.jpg",
    tech: ["Figma", "UI Design", "Prototype"],
    href: "/categories/ui-ux",
  },
  {
    id: 3,
    title: "Brand Visual Campaign",
    category: "Graphic Design",
    description:
      "Desain visual campaign untuk kebutuhan branding dengan fokus pada komunikasi pesan dan identitas visual.",
    image: "/images/projects/project-3.jpg",
    tech: ["Branding", "Typography", "Layout"],
    href: "/categories/graphic-design",
  },
];

export default function ProjectSection() {
  return (
    <section
      id="project"
      className="relative bg-black px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            Selected Works
          </p>

          <h2 className="mt-4 text-3xl font-semibold leading-tight text-white md:text-5xl">
            Beberapa project dan karya pilihan yang merepresentasikan gaya serta
            fokus saya.
          </h2>

          <p className="mt-5 text-[15px] leading-8 text-white/65 md:text-[16px]">
            Kumpulan karya ini menunjukkan bagaimana saya menggabungkan estetika,
            detail, dan pendekatan kreatif dalam setiap project yang saya
            kerjakan.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-xl backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--primary)]/40 hover:bg-white/[0.08]"
            >
              <div className="relative h-[260px] w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                <div className="absolute left-5 top-5">
                  <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/65">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    href={project.href}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-medium text-[var(--primary-foreground)] transition hover:opacity-90"
                  >
                    Lihat Detail
                    <EyeIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}