"use client";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
    const [loading, setLoading] = useState(false);

    const t = useTranslations("contact");
    const toast = useToast();
    const form = useForm<{ full_name: string; phone_number: string }>({
        disabled: loading,
    });

    async function onSubmit(data: { full_name: string; phone_number: string }) {
        setLoading(true);
        const BOT_TOKEN = "7943206840:AAF2hWSLiIYxDNY4rt6L1UW2iJS-3BZyDdI";
        const USER_ID = "448509829";
        const message = `📞 Yangi aloqa so‘rovi:\n👤 Ism: ${data.full_name}\n📱 Telefon: ${data.phone_number}`;

        const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: USER_ID, text: message }),
        });

        setLoading(false);
        if (response.ok) {
            form.reset();
            toast.toast({
                title: t("Success"),
                description: t("We received your request"),
            });
        } else {
            toast.toast({
                title: t("Error"),
                description: t("Something went wrong"),
            });
        }
    }
    return (
        <section id="contact" className="py-20 bg-secondary">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-4">{t("title")}</h2>
                    <p className="text-muted-foreground">{t("subtitle")}</p>
                </div>
                <Card className="max-w-md mx-auto">
                    <CardContent className="py-6">
                        <form
                            className="space-y-4"
                            onSubmit={form.handleSubmit(onSubmit)}
                        >
                            <div className="space-y-1">
                                <label
                                    htmlFor="full_name"
                                    className={`text-sm font-medium ${
                                        form.formState.errors.full_name
                                            ? "text-red-500"
                                            : ""
                                    }`}
                                >
                                    {t("Full name")}
                                </label>
                                <Input
                                    id="full_name"
                                    placeholder={t("Full name")}
                                    {...form.register("full_name", {
                                        required: true,
                                    })}
                                />
                            </div>
                            <div className="space-y-1">
                                <label
                                    htmlFor="phone_number"
                                    className={`text-sm font-medium ${
                                        form.formState.errors.phone_number
                                            ? "text-red-500"
                                            : ""
                                    }`}
                                >
                                    {t("Phone number")}
                                </label>
                                <Input
                                    id="phone_number"
                                    placeholder={t("Phone number")}
                                    type="tel"
                                    {...form.register("phone_number", {
                                        required: true,
                                        minLength: 9,
                                    })}
                                />
                            </div>
                            <Button
                                aria-label="Submit"
                                className="w-full"
                                disabled={loading}
                            >
                                {t("Submit")}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
}
