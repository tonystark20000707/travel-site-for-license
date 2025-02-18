import Contact from "@/components/contact";
import Footer from "@/components/footer";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import React from "react";

export default async function Home() {
    const t = await getTranslations();
    return (
        <main>
            <Header />
            <section
                id="home"
                className="relative h-screen flex items-center justify-center overflow-hidden"
            >
                <div className="absolute inset-0">
                    <Image
                        src={"/bg.jpg"}
                        alt="Beautiful Bukhara City"
                        fill
                        objectFit="cover"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/60" />{" "}
                </div>
                <div className="relative container mx-auto px-4 text-center text-white z-10">
                    <span className="animate-fade-in inline-block mb-4 px-3 py-1 bg-primary/20 backdrop-blur-sm rounded-full text-sm font-medium">
                        {t("home.welcome")}
                    </span>
                    <h1 className="animate-slide-up text-5xl md:text-6xl font-bold mb-6">
                        {t("home.title")}
                    </h1>
                    <p className="animate-slide-up text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
                        {t("home.subtitle")}
                    </p>
                    <a href="#packages">
                        <Button
                            variant="default"
                            size="lg"
                            className="animate-slide-up"
                            aria-label="Explore Packages"
                        >
                            {t("home.exploreButton")}
                        </Button>
                    </a>
                </div>
            </section>
            {packages.map((p) => (
                <section
                    key={p.title}
                    id="packages"
                    className="py-16 px-6 bg-white"
                >
                    <div className="container mx-auto">
                        <h2 className="text-3xl font-bold text-center mb-12">
                            {t(p.title)}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 container mx-auto">
                            {p.tours.map((destination) => (
                                <Card
                                    key={destination.key}
                                    className="overflow-hidden glass-card"
                                >
                                    <div className="aspect-video relative">
                                        <Image
                                            fill
                                            src={destination.image}
                                            alt={destination.key}
                                            className="object-cover w-full h-full"
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-semibold mb-2">
                                            {t("packages." + destination.key)}
                                        </h3>
                                        <a href="#contact">
                                            <Button
                                                className="w-full mt-4"
                                                aria-label="Book Now"
                                            >
                                                {t("packages.bookNow")}
                                            </Button>
                                        </a>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            ))}
            <section id="services" className="py-20 bg-secondary">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">
                            {t("services.title")}
                        </h2>
                        <p className="text-muted-foreground">
                            {t("services.subtitle")}
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {services.map((service) => (
                            <Card key={service.title} className="p-6">
                                <h3 className="font-bold mb-2">
                                    {t("services_card." + service.title)}
                                </h3>
                                <p className="text-muted-foreground text-sm">
                                    {t("services_card." + service.description)}
                                </p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
            <section id="about" className="py-20 ">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl font-bold mb-6">
                            {t("about.title")}
                        </h2>
                        <p className="text-lg text-muted-foreground mb-8">
                            {t("about.description")}
                        </p>
                    </div>
                </div>
            </section>
            <Contact />
            <Footer />
        </main>
    );
}

const services = [
    {
        title: "International Tourism",
        description:
            "Comprehensive tour packages to Uzbekistan's most beautiful destinations",
    },
    {
        title: "Visa Assistance",
        description:
            "Professional support with visa applications and documentation",
    },
    {
        title: "Flight Booking",
        description:
            "Domestic and international flight reservations at competitive prices",
    },
    {
        title: "Hotel Booking",
        description:
            "Wide selection of accommodations from luxury to budget-friendly options",
    },
];

const packages = [
    {
        title: "packages.subtitle",
        tours: [
            {
                key: "Tashkent",
                image: "https://cdn2.wanderlust.co.uk/media/1006/mosque-2.jpg?anchor=center&format=auto&height=0&mode=crop&quality=90&rnd=132155220720000000&width=1920",
            },
            {
                key: "Samarkand",
                image: "https://cdn.odysseytraveller.com/app/uploads/2019/07/registan-square-samarkand.jpg",
            },
            {
                key: "Bukhara",
                image: "https://minzifatravel.com/wp-content/uploads/2021/04/bukhara.jpg",
            },
        ],
    },
    {
        title: "packages.title",
        tours: [
            {
                key: "Turkey",
                image: "https://images.unsplash.com/photo-1589561454226-796a8aa89b05",
            },
            {
                key: "Dubai",
                image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
            },
            {
                key: "Malaysia",
                image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07",
            },
        ],
    },
];
