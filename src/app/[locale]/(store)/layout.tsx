import Navbar from "@/components/store/Navbar";
import HydrateCart from "@/components/store/HydrateCart";

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <HydrateCart />
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
    </>
  );
}
