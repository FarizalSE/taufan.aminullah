import Image from "next/image";

const aboutItems = [
  {
    label: "Nama",
    value: "Taufan Aminullah",
  },
  {
    label: "Pendidikan",
    value: "S1 Informatika",
  },
  {
    label: "Profesi",
    value: "Photographer & Creative Enthusiast",
  },
  {
    label: "Hobi",
    value: "Fotografi, Traveling, Editing, Eksplor Visual",
  },
  {
    label: "Fokus",
    value: "Portrait, Street Photography, Landscape",
  },
  {
    label: "Domisili",
    value: "Indonesia",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-black px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-[420px_1fr]">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-sm">
            <div className="relative h-[460px] w-full">
              <Image
                src="/assets/image2.jpg"
                alt="Taufan Aminullah"
                fill
                className="object-cover"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-sm font-medium text-white/70">
                Photographer
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-white">
                Taufan Aminullah
              </h3>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
              About Me
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white md:text-5xl">
              Mengenal saya lebih dekat melalui karya, identitas, dan minat
              yang saya tekuni.
            </h2>

            <p className="mt-6 max-w-3xl text-[15px] leading-8 text-white/70 md:text-[17px]">
              Saya adalah seorang fotografer yang bersemangat dalam menangkap
              momen, emosi, dan cerita melalui visual. Saya menikmati proses
              membangun karya yang tidak hanya indah secara estetika, tetapi
              juga memiliki makna. Dengan pengalaman di berbagai jenis
              fotografi, saya terus mengeksplorasi pendekatan kreatif untuk
              menghasilkan hasil visual yang kuat dan berkarakter.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {aboutItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-lg backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--primary)]/40 hover:bg-white/10"
                >
                  <p className="text-sm font-medium text-white/50">
                    {item.label}
                  </p>
                  <h3 className="mt-2 text-base font-semibold leading-7 text-white">
                    {item.value}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}