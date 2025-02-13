import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface TravelPackageProps {
    title: string;
    description: string;
    price: string;
    image: string;
}

export function TravelPackage({
    title,
    description,
    price,
    image,
}: TravelPackageProps) {
    return (
        <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg group">
            <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                    fill
                    objectFit="cover"
                    src={image}
                    alt={title}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <CardHeader>
                <CardTitle className="text-xl md:text-2xl">{title}</CardTitle>
                <CardDescription className="text-sm md:text-base">
                    {description}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-between">
                    <span className="text-xl md:text-2xl font-bold text-primary">
                        {price}
                    </span>
                    <Button className="transition-transform hover:scale-105">
                        Book Now
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
