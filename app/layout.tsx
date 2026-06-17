import type { ReactNode } from "react";

export const metadata = {
  title: "SWC emotion plugin stray space bug repro",
  description:
    "Reproduction for the stray space inserted between adjacent template literal interpolations by the SWC emotion transform.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
