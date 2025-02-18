"use client";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePathname, useRouter } from "@/i18n/routing";
import { useLocale } from "next-intl";

interface Language {
    code: string;
    name: string;
}

const languages: Language[] = [
    { code: "uz", name: "O`zbekcha" },
    { code: "ru", name: "Русский" },
    { code: "en", name: "English" },
];

export function LanguageSwitcher() {
    const router = useRouter();
    const pathname = usePathname();
    const locale = useLocale();

    function changeLang(lang: string) {
        router.replace({ pathname }, { locale: lang });
    }
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild aria-label="Language switcher">
                <Button
                    variant="ghost"
                    size="icon"
                    className="w-10 h-10"
                    aria-label="Language switcher"
                >
                    <Globe className="h-5 w-5" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[150px] bg-white">
                {languages.map((lang) => (
                    <DropdownMenuItem
                        key={lang.code}
                        className={`cursor-pointer ${
                            locale === lang.code && "text-primary"
                        }`}
                        onClick={() => changeLang(lang.code)}
                        aria-label={lang.name}
                    >
                        {lang.name}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
