
export interface FamilyMember {
    name: string;
    relation: string;
    isDeceased?: boolean;
}

export interface TimelineEvent {
    year: string;
    title: string;
    description: string;
}

export interface Tribute {
    name: string;
    relation: string;
    text: string;
    image?: string;
}

export interface GalleryImage {
    src: string;
    alt: string;
    caption?: string;
}

export interface MemorialData {
    name: string;
    birthDate: string;
    deathDate: string;
    heroImage: string;
    portraitImage: string;
    quote: string;
    biography: {
        text: string[]; // Array of paragraphs
        stats: {
            label: string;
            value: string;
        }[];
    };
    habits: {
        title: string;
        items: string[];
    }[];
    favoriteQuotes: string[];
    familyTree: {
        parents: FamilyMember[];
        siblings: FamilyMember[];
        spouse: FamilyMember;
        children: FamilyMember[];
        grandchildren: FamilyMember[];
    };
    timeline: TimelineEvent[];
    gallery: GalleryImage[];
    tributes: Tribute[];
    location: {
        cemetery: {
            name: string;
            address: string;
            city: string;
            cep?: string;
            phone?: string;
            hours?: string;
        };
        tomb: {
            quadra?: string;
            setor?: string;
            numero: string;
            referencia?: string;
        };
        directions?: {
            byCar?: string[];
            toTomb?: string[];
        };
        mapLink?: string;
    };
    footerMessage?: string;
}
