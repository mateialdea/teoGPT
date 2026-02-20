import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "teoGpt",
  description: "Chat with ChatGPT",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          backgroundColor: "#111",
          color: "#eee",
        }}
      >
        {children}
      </body>
    </html>
  );
}

