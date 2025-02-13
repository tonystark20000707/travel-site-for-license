import { getTranslations } from "next-intl/server";
import React from "react";

export default async function Footer() {
    const t = await getTranslations("footer");
    return (
        <footer className="bg-primary text-primary-foreground py-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap gap-8 justify-between w-full">
                    <div>
                        <h3 className="font-bold mb-4">{t("Contact")}</h3>
                        <p className="text-sm opacity-80 font-medium">
                            {t("Phone number")}:{" "}
                            <a href="tel: +998903186111">+998 90 318 61 11</a>
                        </p>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">{t("Legal")}</h3>
                        <div className="space-y-2 font-medium">
                            <a
                                href="#"
                                className="block text-sm opacity-80 hover:opacity-100"
                            >
                                {t("Privacy Policy")}
                            </a>
                            <a
                                href="#"
                                className="block text-sm opacity-80 hover:opacity-100"
                            >
                                {t("Terms and Conditions")}
                            </a>
                            <a
                                href="#"
                                className="block text-sm opacity-80 hover:opacity-100"
                            >
                                {t("Booking Conditions")}
                            </a>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">{t("Follow Us")}</h3>
                        <div className="flex space-x-4 font-medium">
                            <a
                                href="https://www.instagram.com/qaratour.uz?utm_source=qr&igsh=MXU5OXVrbXJmdzd0Yw=="
                                target="_blank"
                                className="opacity-80 hover:opacity-100 transition-opacity"
                            >
                                {t("Instagram")}
                            </a>
                        </div>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm opacity-80">
                    {t("Copyright")}
                </div>
            </div>
        </footer>
    );
}
