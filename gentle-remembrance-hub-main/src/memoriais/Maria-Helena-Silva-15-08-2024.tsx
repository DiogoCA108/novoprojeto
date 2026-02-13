import { MemorialData } from "@/types/memorial";
import heroBackground from "@/assets/memorial-hero.jpg";
import portraitImage from "@/assets/memorial-portrait.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

const memorialData: MemorialData = {
    name: "Maria Helena Silva",
    birthDate: "1945-03-15",
    deathDate: "2024-08-15",
    heroImage: heroBackground.src,
    portraitImage: portraitImage.src,
    quote: "O amor que demos permanece para sempre nos corações daqueles que tocamos.",
    biography: {
        text: [
            "Maria Helena nasceu em um pequeno vilarejo no interior de Minas Gerais, onde cresceu cercada pelo amor de sua família e pela beleza da natureza. Desde jovem, demonstrou uma paixão inabalável pela vida e um coração generoso que tocou todos ao seu redor.",
            "Ao longo de sua vida, dedicou-se incansavelmente à sua família, criando três filhos com todo o amor e sabedoria que possuía. Sua cozinha era o coração da casa, onde reunia gerações em torno de receitas passadas de mãe para filha.",
            "Professora por vocação, ensinou não apenas nas salas de aula, mas através de cada gesto de bondade e cada palavra de encorajamento. Sua herança vive em todos aqueles cujas vidas ela tocou."
        ],
        stats: [
            { label: "Filhos", value: "3" },
            { label: "Netos", value: "7" },
            { label: "Anos de Ensino", value: "40" }
        ]
    },
    habits: [
        {
            title: "Bebidas Favoritas",
            items: ["Café coado pela manhã", "Chá de camomila à noite", "Suco de laranja natural"]
        },
        {
            title: "Comidas Preferidas",
            items: ["Pão de queijo caseiro", "Frango com quiabo", "Doce de leite da fazenda"]
        },
        {
            title: "Hábitos Queridos",
            items: ["Regar as plantas ao amanhecer", "Ouvir rádio AM enquanto cozinhava", "Bordar à tarde na varanda"]
        }
    ],
    favoriteQuotes: [
        "A vida é muito curta para guardar rancor.",
        "Quem planta bondade, colhe amor.",
        "Cada dia é uma nova oportunidade de fazer o bem."
    ],
    familyTree: {
        parents: [
            { name: "José Antônio", relation: "Pai", isDeceased: true },
            { name: "Rosa Maria", relation: "Mãe", isDeceased: true },
        ],
        siblings: [
            { name: "João Carlos", relation: "Irmão", isDeceased: true },
            { name: "Ana Paula", relation: "Irmã" },
            { name: "Pedro Henrique", relation: "Irmão" },
        ],
        spouse: { name: "Francisco José", relation: "Esposo", isDeceased: true },
        children: [
            { name: "Carlos Eduardo", relation: "Filho" },
            { name: "Mariana Helena", relation: "Filha" },
            { name: "Roberto José", relation: "Filho" },
        ],
        grandchildren: [
            { name: "Lucas", relation: "Neto" },
            { name: "Julia", relation: "Neta" },
            { name: "Gabriel", relation: "Neto" },
            { name: "Isabela", relation: "Neta" },
            { name: "Matheus", relation: "Neto" },
            { name: "Sofia", relation: "Neta" },
            { name: "Pedro", relation: "Neto" },
        ]
    },
    timeline: [
        {
            year: "1945",
            title: "Nascimento",
            description: "Maria Helena nasceu em 15 de março, em São João del-Rei, Minas Gerais.",
        },
        {
            year: "1965",
            title: "Casamento",
            description: "Casou-se com José Carlos, o amor de sua vida, em uma cerimônia íntima.",
        },
        {
            year: "1968",
            title: "Primeiro Filho",
            description: "Nascimento de Pedro, seu primogênito, trazendo alegria imensa à família.",
        },
        {
            year: "1975",
            title: "Carreira no Ensino",
            description: "Iniciou sua carreira como professora, dedicando-se à educação por 40 anos.",
        },
        {
            year: "1995",
            title: "Primeiro Neto",
            description: "A chegada do primeiro neto, Lucas, trouxe uma nova fase de felicidade.",
        },
        {
            year: "2024",
            title: "Partida",
            description: "Maria Helena partiu pacificamente, cercada pelo amor de sua família.",
        }
    ],
    gallery: [
        { src: gallery1.src, caption: "Com os netos no jardim, 1998", alt: "Com os netos" },
        { src: gallery2.src, caption: "Na cozinha, preparando suas receitas especiais", alt: "Na cozinha" },
        { src: gallery3.src, caption: "Passeio com José Carlos no parque", alt: "Passeio no parque" },
        { src: gallery4.src, caption: "Natal em família, 2019", alt: "Natal em família" },
    ],
    tributes: [
        {
            name: "Pedro Silva",
            relation: "Filho",
            text: "Mãe, sua luz continua a nos guiar. Seu amor, paciência e sabedoria moldaram quem sou hoje. Sinto sua falta todos os dias.",
        },
        {
            name: "Ana Luísa",
            relation: "Neta",
            text: "Vovó, obrigada por todas as histórias antes de dormir, pelos bolinhos de chuva e pelo abraço mais acolhedor do mundo. Você vive em mim.",
        },
        {
            name: "Mariana Costa",
            relation: "Ex-aluna",
            text: "Professora Maria Helena me ensinou mais do que português - me ensinou a acreditar em mim mesma. Uma educadora extraordinária.",
        },
        {
            name: "Carlos Eduardo",
            relation: "Vizinho",
            text: "Dona Maria era a alma do bairro. Sempre com um sorriso e uma palavra amiga. O bairro não é o mesmo sem ela.",
        },
    ],
    location: {
        cemetery: {
            name: "Cemitério da Saudade",
            address: "Rua das Flores, 1500 - Centro",
            city: "Belo Horizonte - MG",
            cep: "30000-000",
            phone: "(31) 3333-4444",
            hours: "Visitação: 7h às 18h (todos os dias)",
        },
        tomb: {
            quadra: "Quadra 15",
            setor: "Setor B",
            numero: "Túmulo 247",
            referencia: "Próximo à capela principal, lado esquerdo",
        },
        directions: {
            byCar: [
                "Seguir pela Av. Afonso Pena sentido Centro",
                "Virar à direita na Rua dos Guajajaras",
                "Continuar por 2 km até a Rua das Flores",
                "O cemitério estará à sua esquerda",
                "Estacionamento gratuito disponível",
            ],
            toTomb: [
                "Entrar pela entrada principal",
                "Seguir reto pela alameda central",
                "Após a capela, virar à esquerda",
                "Caminhar 100 metros até a Quadra 15",
                "O túmulo 247 está na fileira B",
            ]
        }
    }
};

export default memorialData;
