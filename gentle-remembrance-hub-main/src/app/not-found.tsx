import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="text-center">
                <h1 className="text-4xl font-serif font-bold mb-4">404</h1>
                <p className="text-xl text-muted-foreground mb-4">Página não encontrada</p>
                <Button asChild>
                    <Link href="/">Voltar ao Início</Link>
                </Button>
            </div>
        </div>
    );
}
