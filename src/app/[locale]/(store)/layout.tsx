import { createClient } from "@/lib/supabase/server";
import Navbar from "@/components/store/Navbar";
import HydrateCart from "@/components/store/HydrateCart";

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <>
      <HydrateCart />
      <Navbar userEmail={user?.email} />
      <main className="flex-1 pt-16">{children}</main>
    </>
  );
}
