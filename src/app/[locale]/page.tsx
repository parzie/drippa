import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("nav");

  return (
    <main className="flex flex-1 flex-col items-center justify-center">
      <h1 className="text-4xl font-bold tracking-tight">Drippa</h1>
      <p className="mt-2 text-zinc-500">{t("products")}</p>
    </main>
  );
}
