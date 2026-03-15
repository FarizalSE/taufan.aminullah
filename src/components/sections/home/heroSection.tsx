import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate min-h-screen overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/assets/image.jpg"
          alt="Background hero"
          fill
          priority
          className="object-cover scale-105"
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 -z-10 bg-black/60" />

      {/* Content */}
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6 py-16 text-center">
        <div className="max-w-4xl">
          <h1 className="text-[42px] font-semibold leading-tight text-white md:text-[72px]">
            Halo, saya Taufan Aminullah
          </h1>

          <p className="mt-5 text-[18px] leading-7 text-white/80 md:text-[24px]">
            Photography Enthusiast
          </p>
        </div>
      </div>
    </section>
  );
}