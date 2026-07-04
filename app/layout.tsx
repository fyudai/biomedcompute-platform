import type { Metadata } from "next";
import { Inter, Sora, Fraunces } from "next/font/google";
import "./globals.css";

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
    title: "BioMedCompute Lab",
    description:
        "An interactive scientific-computing platform for learning and applying computational methods in biomedical research.",
};

// Applies the saved theme before first paint to avoid a flash of the default.
const themeScript = `(function(){try{var t=localStorage.getItem('bmc-theme');if(!t||['clinical','spectral','histology'].indexOf(t)<0)t='clinical';document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','clinical');}})();`;

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            data-theme="clinical"
            suppressHydrationWarning
            className={`${inter.variable} ${sora.variable} ${fraunces.variable} h-full antialiased`}
        >
            <body>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
                <main>{children}</main>
            </body>
        </html>
    );
}
