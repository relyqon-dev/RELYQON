import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "RELYQON | Connect ideas. Build the future.",
  description:
    "RELYQON brings together software development, AI solutions, mobile and web apps, and more. Connect ideas and start a conversation.",
  applicationName: "RELYQON",
  openGraph: {
    title: "RELYQON | Connect ideas. Build the future.",
    description:
      "Software development, AI solutions, mobile and web apps, and more.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "RELYQON | Connect ideas. Build the future.",
    description:
      "Software development, AI solutions, mobile and web apps, and more.",
  },
  icons: {
    icon: "/images/relyqon-mark.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div
          hidden
          aria-hidden="true"
          dangerouslySetInnerHTML={{
            __html: `<!--
THESIS: Connect ideas to digital services; refuse unsupported proof or history.
OWN-WORLD: Architectural black, warm cream, measured red, hard edges, and the supplied dusk headquarters image.
STORY: Visitors understand the four service areas and choose a conversation.
FIRST VIEWPORT: A quiet wordmark and navigation sit above a full-bleed architectural image; the brand line and two actions anchor the lower left.
FORM: Persuade, using an image-led architectural stage and editorial service index.
-->`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
