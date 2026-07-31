import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

/**
 * The chrome every page of the site shares: the fixed navbar, the page body,
 * and the footer.
 *
 * It lives in a route group rather than in `app/layout.tsx` so the document
 * shell stays free of page furniture, and so a future route that needs
 * different chrome (a full-screen notebook, say) can sit outside `(site)`
 * without unpicking anything.
 *
 * The landmark structure is the point: exactly one <main>, wrapping only the
 * page, with <header> and <footer> as its siblings. The skip link is the
 * first focusable thing in the document — the navbar is the only way to reach
 * the four frameworks, and a keyboard user should not have to tab through it
 * on every page.
 */
export default function SiteLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <a
                href="#content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
            >
                Skip to content
            </a>
            <Navbar />
            <main id="content">{children}</main>
            <Footer />
        </>
    );
}
