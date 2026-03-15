import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-[var(--text-title)]">
          Kategori tidak ditemukan
        </h1>
        <p className="mt-3 text-[var(--text-disable)]">
          Halaman yang kamu cari tidak tersedia.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-medium text-white"
        >
          Kembali ke Home
        </Link>
      </div>
    </main>
  );
}