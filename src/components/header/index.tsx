import Image from "next/image";
import { LanguageSwitcher } from "./lang-switcher";

export async function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Image
                            src="/logo.png"
                            alt="Travel Breeze Logo"
                            className="w-28 sm:w-32 pt-4 -ml-3"
                            width={100}
                            height={100}
                            loading="lazy"
                        />
                    </div>

                    <LanguageSwitcher />
                </div>
            </div>
        </header>
    );
}
