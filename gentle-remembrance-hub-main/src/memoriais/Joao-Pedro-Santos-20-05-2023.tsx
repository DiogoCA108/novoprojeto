import { MemorialData } from "@/types/memorial";
import heroBackground from "@/assets/memorial-hero.jpg";
import portraitImage from "@/assets/memorial-portrait.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

const memorialData: MemorialData = {
    name: "João Pedro Santos",
    birthDate: "1950-02-20",
    deathDate: "2023-05-20",
    heroImage: heroBackground.src,
    portraitImage: portraitImage.src,
    quote: "A simplicidade é o último grau de sofisticação.",
    biography: {
        text: [
            "João Pedro foi um homem de sorriso fácil e coração gigante. Nascido no interior de São Paulo, trouxe consigo a tranquilidade do campo e a sabedoria de quem aprendeu com a terra.",
            "Dedicou sua vida à marcenaria, transformando madeira bruta em obras de arte que hoje decoram lares por toda a cidade. Suas mãos calejadas contavam histórias de trabalho duro e honesto.",
            "Mas seu maior orgulho sempre foi a família. Pai de dois filhos e avô de quatro netos, não media esforços para ver todos reunidos em volta da mesa aos domingos."
        ],
        stats: [
            { label: "Filhos", value: "2" },
            { label: "Netos", value: "4" },
            { label: "Anos de Marcenaria", value: "45" }
        ]
    },
    habits: [
        {
            title: "Passatempos",
            items: ["Pescar no rio aos sábados", "Jogar dominó com os amigos", "Ouvir moda de viola"]
        },
        {
            title: "Gastronomia",
            items: ["Churrasco de domingo", "Feijoada completa", "Doce de abóbora"]
        },
        {
            title: "Pequenos Prazeres",
            items: ["Caminhar descalço na grama", "Assistir ao pôr do sol", "Contar histórias para os netos"]
        }
    ],
    favoriteQuotes: [
        "O que se leva da vida é a vida que se leva.",
        "Não deixe para amanhã o que pode fazer hoje.",
        "A família é a base de tudo."
    ],
    familyTree: {
        parents: [
            { name: "Antônio Santos", relation: "Pai", isDeceased: true },
            { name: "Maria Clara", relation: "Mãe", isDeceased: true },
        ],
        siblings: [
            { name: "Carlos Alberto", relation: "Irmão" },
            { name: "Lúcia Ferreira", relation: "Irmã" },
        ],
        spouse: { name: "Teresa Santos", relation: "Esposa" },
        children: [
            { name: "Marcos Vinícius", relation: "Filho" },
            { name: "Juliana Costa", relation: "Filha" },
        ],
        grandchildren: [
            { name: "Pedro", relation: "Neto" },
            { name: "Ana", relation: "Neta" },
            { name: "Lucas", relation: "Neto" },
            { name: "Beatriz", relation: "Neta" },
        ]
    },
    timeline: [
        {
            year: "1950",
            title: "Nascimento",
            description: "João Pedro nasceu em 20 de fevereiro, em Ribeirão Preto, interior de São Paulo.",
        },
        {
            year: "1975",
            title: "Casamento",
            description: "Uniu-se a Teresa, sua companheira de toda a vida.",
        },
        {
            year: "1978",
            title: "Abertura da Marcenaria",
            description: "Realizou o sonho de abrir sua própria oficina, a 'Santos Móveis'.",
        },
        {
            year: "1980",
            title: "Paternidade",
            description: "Nascimento de seu primeiro filho, Marcos.",
        },
        {
            year: "2010",
            title: "Aposentadoria",
            description: "Passou o comando da marcenaria para o filho e dedicou-se à pesca.",
        },
        {
            year: "2023",
            title: "Despedida",
            description: "Deixou saudades eternas em 20 de maio.",
        }
    ],
    gallery: [
        { src: gallery1.src, caption: "Pescaria no Pantanal, 2015", alt: "Pescaria" },
        { src: gallery2.src, caption: "Trabalhando na oficina", alt: "Na oficina" },
        { src: gallery3.src, caption: "Bodas de Ouro com Teresa", alt: "Bodas de Ouro" },
        { src: gallery4.src, caption: "Churrasco com a família", alt: "Churrasco" },
    ],
    tributes: [
        {
            name: "Teresa Santos",
            relation: "Esposa",
            text: "João, você foi meu melhor amigo e grande amor. A casa está silenciosa sem suas risadas, mas meu coração está cheio de gratidão pelos anos que vivemos juntos.",
        },
        {
            name: "Marcos Vinícius",
            relation: "Filho",
            text: "Paizão, prometo cuidar da oficina com o mesmo carinho que o senhor. Obrigado por me ensinar a ser um homem honrado.",
        },
        {
            name: "Juliana Costa",
            relation: "Filha",
            text: "Vou sentir falta dos seus conselhos e do seu abraço de urso. Te amo para sempre, pai.",
        },
    ],
    location: {
        cemetery: {
            name: "Cemitério Parque das Flores",
            address: "Av. da Saudade, 500 - Jardim Primavera",
            city: "Ribeirão Preto - SP",
            cep: "14000-000",
            phone: "(16) 3333-5555",
            hours: "Visitação: 8h às 17h (todos os dias)",
        },
        tomb: {
            quadra: "Quadra dos Ipês",
            setor: "Alameda 3",
            numero: "Túmulo 105",
            referencia: "Próximo ao lago",
        },
        directions: {
            byCar: [
                "Seguir pela Via Norte",
                "Entrar na saída para Av. da Saudade",
                "O cemitério fica no final da avenida",
            ],
            toTomb: [
                "Entrar pelo portão 2",
                "Seguir a alemeda principal até o lago",
                "Virar à direita na Alameda dos Ipês",
                "O túmulo 105 estará à esquerda",
            ]
        }
    }
};

export default memorialData;
