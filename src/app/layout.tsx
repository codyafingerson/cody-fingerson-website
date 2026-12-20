import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import Container from "../components/Container";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const description =
    "Cody Fingerson is an IT professional with a background in software development, focused on systems administration, cybersecurity, and automation.";

export const metadata: Metadata = {
    metadataBase: new URL("https://codyfingerson.com"),
    title: {
        default: "Cody Fingerson",
        template: "%s | Cody Fingerson",
    },
    description,
    authors: [{ name: "Cody Fingerson" }],
    openGraph: {
        type: "website",
        locale: "en_US",
        title: "Cody Fingerson",
        description,
        url: "https://codyfingerson.com",
        siteName: "Cody Fingerson",
    },
    twitter: {
        card: "summary_large_image",
        title: "Cody Fingerson",
        description,
    },
    appleWebApp: {
        capable: true,
        title: "Cody F.",
        statusBarStyle: "black",
    },
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <Navbar />
                <Container>{children}</Container>
                <Footer />
                <Analytics />
            </body>
        </html>
    );
}
