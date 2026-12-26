import { Navbar } from "@/components/navbar";

/** The frame of every page behind the login: the menu and the white content box. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-[730px] bg-white md:content-box">{children}</main>
    </>
  );
}
