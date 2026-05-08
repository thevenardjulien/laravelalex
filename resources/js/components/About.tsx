import pandaPc from '@/../images/pandapc.png';

export default function About() {
    return (
        <div className="flex items-center justify-center gap-4">
            <div>
                <img
                    src={pandaPc}
                    alt="panda-pc"
                    width={500}
                    height={500}
                    className="rounded-lg"
                />
            </div>
            <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold">À propos de BobasDev</h2>
                <p>
                    BobasDev accompagne les entreprises, les indépendants et les
                    particuliers dans la réalisation de leurs projets digitaux.
                    Notre expertise couvre aussi bien le développement
                    d'applications web sur-mesure pour les sociétés en quête de
                    renfort technique, que la création ou la refonte de sites
                    internet pour les petites structures et entrepreneurs.
                </p>
                <p>
                    Nous associons la robustesse de Symfony à la modernité de
                    Vue.js ou Svelte JS afin de concevoir des solutions
                    performantes, évolutives et adaptées à chaque besoin.
                </p>
                <p>
                    Chez BobasDev, la qualité du code, la performance et
                    l'expérience utilisateur sont au cœur de chaque projet. Nous
                    nous engageons à transformer vos idées en outils digitaux
                    concrets, pensés pour soutenir votre activité et satisfaire
                    vos utilisateurs.
                </p>
            </div>
        </div>
    );
}
