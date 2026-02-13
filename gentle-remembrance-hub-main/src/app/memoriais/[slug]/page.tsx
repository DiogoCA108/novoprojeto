import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import MemorialPage from "@/components/MemorialPage";
import { MemorialData } from "@/types/memorial";

// Force static generation for these routes if possible, or use dynamic rendering
export const dynamic = 'force-static';

// Helper to get all memorial slugs
async function getMemorials() {
    const memorialsDir = path.join(process.cwd(), "src/memoriais");
    const files = fs.readdirSync(memorialsDir).filter((file) => file.endsWith(".tsx"));

    return files.map((file) => ({
        slug: file.replace(".tsx", ""),
        filename: file,
    }));
}

// Helper to get memorial data
async function getMemorialData(slug: string): Promise<MemorialData | null> {
    try {
        const mobilePath = `../../../memoriais/${slug}`;
        const memorialModule = await import(`../../../memoriais/${slug}`);
        return memorialModule.default;
    } catch (error) {
        console.error(`Error loading memorial ${slug}:`, error);
        return null;
    }
}

export async function generateStaticParams() {
    const memorials = await getMemorials();
    return memorials.map((memorial) => ({
        slug: memorial.slug,
    }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
    const { slug } = await params;
    const data = await getMemorialData(slug);

    if (!data) {
        return {
            title: 'Memorial Não Encontrado'
        }
    }

    return {
        title: `${data.name} - Memorial`,
        description: `Em memória de ${data.name}. ${data.quote}`,
    };
}

export default async function Page({ params }: { params: { slug: string } }) {
    const { slug } = await params;
    const data = await getMemorialData(slug);

    if (!data) {
        notFound();
    }

    return <MemorialPage data={data} />;
}
