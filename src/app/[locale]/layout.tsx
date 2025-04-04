import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { Toaster } from "@/components/ui/toaster";
import Head from "next/head";
import { Metadata } from "next";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Qara Tour - Eng Ishonchli Sayohat Xizmati",
    description:
        "O‘zbekistondagi eng yaxshi sayohat xizmatlari. Qara Tour bilan sayohatingizni rejalashtiring!",
    icons: "/favicon.ico",
    openGraph: {
        title: "Qara Tour - Eng Ishonchli Sayohat Xizmati",
        description: "O‘zbekistonning eng go‘zal maskanlarini kashf eting!",
        images: [
            {
                url: "/images/qaratour-preview.jpg",
                width: 1200,
                height: 630,
                alt: "Qara Tour - O‘zbekiston sayohat xizmati",
            },
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Qara Tour - Eng Ishonchli Sayohat Xizmati",
        description:
            "O‘zbekistonning eng yaxshi sayohat xizmatlaridan foydalaning!",
        images: ["/images/qaratour-preview.jpg"],
    },
    other: {
        "google-site-verification":
            "nm8yFPO2XZ7GHkR1a6LDmLUlHLOgXxAYT7gR_cV6C3E",
        "facebook-domain-verification": "il47iliwykr63idc2og061833v4ouf",
    },
};

const seoData = {
    uz: {
        title: "Qara Tour - Eng Ishonchli Sayohat Xizmati",
        description:
            "O'zbekistondagi eng yaxshi sayohat xizmatlari. Qara Tour bilan sayohatingizni rejalashtiring!",
    },
    ru: {
        title: "Qara Tour - Надежный туристический сервис",
        description:
            "Лучшие туристические услуги в Узбекистане. Планируйте свое путешествие с Qara Tour!",
    },
    en: {
        title: "Qara Tour - Reliable Travel Service",
        description:
            "The best travel services in Uzbekistan. Plan your journey with Qara Tour!",
    },
};

export default async function LocaleLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}>) {
    const locale = (await params).locale as "uz" | "ru" | "en";
    const messages = await getMessages();
    const metadata = seoData[locale] || seoData.uz;

    const siteUrl = `https://qaratour.uz/${locale}`;

    return (
        <html lang={locale} className="scroll-smooth">
            <Head>
                <title>{metadata.title}</title>
                <meta name="description" content={metadata.description} />

                <meta
                    name="facebook-domain-verification"
                    content="il47iliwykr63idc2og061833v4ouf"
                />

                <meta
                    name="google-site-verification"
                    content="nm8yFPO2XZ7GHkR1a6LDmLUlHLOgXxAYT7gR_cV6C3E"
                />

                <link rel="canonical" href="https://qaratour.uz" />
                <link
                    rel="alternate"
                    href="https://qaratour.uz/uz"
                    hrefLang="uz"
                />
                <link
                    rel="alternate"
                    href="https://qaratour.uz/ru"
                    hrefLang="ru"
                />
                <link
                    rel="alternate"
                    href="https://qaratour.uz/en"
                    hrefLang="en"
                />
                <link
                    rel="alternate"
                    href="https://qaratour.uz"
                    hrefLang="x-default"
                />

                <link rel="icon" href="/favicon.ico" />
                <meta name="theme-color" content="#ffffff" />

                <meta property="og:type" content="website" />
                <meta property="og:title" content={metadata.title} />
                <meta
                    property="og:description"
                    content={metadata.description}
                />
                <meta property="og:url" content={siteUrl} />
                <meta
                    property="og:image"
                    content="/images/qaratour-preview.jpg"
                />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={metadata.title} />
                <meta
                    name="twitter:description"
                    content={metadata.description}
                />
                <meta
                    name="twitter:image"
                    content="/images/qaratour-preview.jpg"
                />

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "TravelAgency",
                        name: "Qara Tour",
                        description: metadata.description,
                        url: siteUrl,
                        logo: "https://qaratour.uz/logo.png",
                        sameAs: [
                            "https://www.facebook.com/qaratour",
                            "https://www.instagram.com/qaratour",
                        ],
                        contactPoint: {
                            "@type": "ContactPoint",
                            telephone: "+998-90-318-61-11",
                            contactType: "customer service",
                            availableLanguage: ["Uzbek", "Russian", "English"],
                        },
                    })}
                </script>
            </Head>
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                <NextIntlClientProvider messages={messages}>
                    {children}
                    <Toaster />
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
