import { Button } from './ui/button';

export default function Hero() {
    return (
        <div className="flex flex-col items-center justify-center gap-4 bg-accent p-4">
            <div className="flex flex-col items-center justify-center gap-4">
                <h1 className="text-2xl font-bold">Bienvenue chez BobasDev</h1>
                <h2 className="text-xl font-bold">Développement web moderne</h2>
                <p className="text-sm text-balance">
                    Création et refonte de sites web, développement
                    d'applications sur-mesure pour particuliers et entreprises.
                </p>
            </div>
            <div className="flex items-center justify-center gap-4">
                <Button>Voir mes projets</Button>
                <Button>Me contacter</Button>
            </div>
        </div>
    );
}
