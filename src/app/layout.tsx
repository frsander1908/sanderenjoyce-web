import type { Metadata } from "next";
import "./globals.css";

const title = "Sander, Joyce, Mila & Sem";

export const metadata: Metadata = {
  title: { default: title, template: `${title} - %s` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
