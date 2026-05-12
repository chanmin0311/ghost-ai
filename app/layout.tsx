import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Ghost AI",
    description:
        "Ghost AI is an interactive systems design assistant that helps you design and build complex systems with ease.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark h-full antialiased">
            <body className="min-h-full flex flex-col">{children}</body>
        </html>
    );
}
