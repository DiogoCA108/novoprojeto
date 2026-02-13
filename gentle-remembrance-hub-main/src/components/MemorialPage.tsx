"use client";

import { useEffect } from "react";
import { MemorialData } from "@/types/memorial";
import HeroSection from "@/components/memorial/HeroSection";
import BiographySection from "@/components/memorial/BiographySection";
import QuotesAndHabitsSection from "@/components/memorial/QuotesAndHabitsSection";
import FamilyTreeSection from "@/components/memorial/FamilyTreeSection";
import TimelineSection from "@/components/memorial/TimelineSection";
import GallerySection from "@/components/memorial/GallerySection";
import TributesSection from "@/components/memorial/TributesSection";
import LocationSection from "@/components/memorial/LocationSection";
import FooterSection from "@/components/memorial/FooterSection";
import ShareButtons from "@/components/memorial/ShareButtons";

interface MemorialPageProps {
    data: MemorialData;
}

const MemorialPage = ({ data }: MemorialPageProps) => {
    // useEffect removed as metadata handles title

    const dates = `${new Date(data.birthDate).getFullYear()} — ${new Date(data.deathDate).getFullYear()}`;

    return (
        <main className="min-h-screen">
            <HeroSection
                name={data.name}
                dates={dates}
                heroImage={data.heroImage}
                portraitImage={data.portraitImage}
                quote={data.quote}
            />
            <BiographySection biography={data.biography} />
            <QuotesAndHabitsSection
                favoriteQuotes={data.favoriteQuotes}
                habits={data.habits}
            />
            <FamilyTreeSection familyTree={data.familyTree} />
            <TimelineSection timeline={data.timeline} />
            <GallerySection gallery={data.gallery} />
            <TributesSection tributes={data.tributes} />
            <LocationSection location={data.location} />
            <FooterSection
                message={data.footerMessage}
                familyName={data.familyTree.parents && data.familyTree.parents[0] ? `Família ${data.familyTree.parents[0].name.split(' ').pop()}` : undefined}
            />
            <ShareButtons />
        </main>
    );
};

export default MemorialPage;
