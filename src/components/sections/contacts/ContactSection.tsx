"use client";

import { PhoneCall } from "lucide-react";
import { FormEvent, useState } from "react";

const contactItems = [
  {
    label: "Email",
    value: "taufanaminullah@email.com",
    href: "mailto:taufanaminullah@email.com",
  },
  {
    label: "Phone",
    value: "+62 812 3456 7890",
    href: "tel:+6281234567890",
  },
  {
    label: "Location",
    value: "Indonesia",
    href: "#",
  },
];

const socialItems = [
  {
    label: "Instagram",
    href: "https://instagram.com",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
  },
  {
    label: "Behance",
    href: "https://behance.net",
  },
];

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const phoneNumber = "6282135413853"; // format internasional tanpa +
    const text = `Halo, saya ${name}.
Email: ${email}

${message}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section
      id="contact"
      className="relative bg-black px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            Contact
          </p>

          <h2 className="mt-4 text-3xl font-semibold leading-tight text-white md:text-5xl">
            Mari terhubung dan diskusikan ide, karya, atau kolaborasi.
          </h2>

          <p className="mt-5 text-[15px] leading-8 text-white/65 md:text-[16px]">
            Saya terbuka untuk project freelance, kolaborasi kreatif, maupun
            diskusi seputar fotografi dan visual branding. Silakan hubungi saya
            melalui informasi di bawah ini.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-white">
                Informasi Kontak
              </h3>

              <div className="mt-6 space-y-4">
                {contactItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-[var(--primary)]/40 hover:bg-white/[0.08]"
                  >
                    <p className="text-sm font-medium text-white/50">
                      {item.label}
                    </p>
                    <p className="mt-2 text-base font-semibold text-white">
                      {item.value}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-white">Social Media</h3>

              <div className="mt-6 flex flex-wrap gap-3">
                {socialItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition hover:border-[var(--primary)]/40 hover:bg-white/[0.08]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-sm md:p-8">
            <h3 className="text-xl font-semibold text-white">
              Kirim Pesan Singkat
            </h3>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="mb-2 block text-sm font-medium text-white/70">
                  Nama
                </label>
                <input
                  type="text"
                  placeholder="Masukkan nama kamu"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[var(--primary)]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-white/70">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Masukkan email kamu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[var(--primary)]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-white/70">
                  Pesan
                </label>
                <textarea
                  rows={5}
                  placeholder="Tulis pesan kamu di sini..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[var(--primary)]"
                  required
                />
              </div>

              <button
                type="submit"
                className="inline-flex rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-medium text-[var(--primary-foreground)] transition hover:opacity-90 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)]"
              >
                <PhoneCall className="mr-2 h-4 w-4" />
                Kirim ke WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}