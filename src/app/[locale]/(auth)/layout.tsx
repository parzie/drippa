import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ink flex flex-col">
      <div className="px-8 py-6">
        <Link
          href="/"
          className="font-display text-[1.5rem] font-semibold tracking-[0.12em] text-cream uppercase no-underline"
        >
          Drippa
        </Link>
      </div>
      <main className="flex-1 flex items-center justify-center px-8 py-16">
        {children}
      </main>
    </div>
  );
}
