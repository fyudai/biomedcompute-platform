import type { Metadata } from "next";
import { Inter, Sora, Fraunces } from "next/font/google";
import "./globals.css";

import { SITE_URL } from "@/lib/site";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const sora = Sora({
    subsets: ["latin"],
    variable: "--font-sora",
    display: "swap",
});

const fraunces = Fraunces({
    subsets: ["latin"],
    variable: "--font-fraunces",
    display: "swap",
});

export const metadata: Metadata = {
    // Resolves the relative URLs Next generates for canonical and social tags.
    // Also what makes the sitemap and the page metadata agree on one origin.
    metadataBase: SITE_URL,
    title: "BioMedCompute Lab",
    description:
        "An interactive scientific-computing platform for learning and applying computational methods in biomedical research.",
};

// Applies the saved appearance before first paint to avoid a flash: the theme
// and resolved light/dark mode, plus whether the curriculum sidebar is
// collapsed (see lib/sidebar.ts). All three are read from the DOM by CSS, so
// they have to be on <html> before anything paints — React is too late.
const themeScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('bmc-theme');if(!t||['clinical','spectral','histology'].indexOf(t)<0)t='clinical';d.setAttribute('data-theme',t);var m=localStorage.getItem('bmc-mode')||'system';var dark=m==='dark'||(m==='system'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);d.setAttribute('data-mode',dark?'dark':'light');d.setAttribute('data-sidebar',localStorage.getItem('bmc-sidebar')==='closed'?'closed':'open');}catch(e){document.documentElement.setAttribute('data-theme','clinical');document.documentElement.setAttribute('data-mode','light');document.documentElement.setAttribute('data-sidebar','open');}})();`;

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            data-theme="clinical"
            data-mode="light"
            data-sidebar="open"
            suppressHydrationWarning
            className={`${inter.variable} ${sora.variable} ${fraunces.variable} h-full antialiased`}
        >
            <body>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
                {children}
            </body>
        </html>
    );
}
