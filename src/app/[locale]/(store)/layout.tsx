import Navbar from "@/components/store/Navbar";

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main style={{ flex: 1, paddingTop: "64px" }}>{children}</main>
    </>
  );
}
