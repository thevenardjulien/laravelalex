import SkillsSection from './SkillsSection';

export default function Skills({ skills }: { skills: string[] }) {
    return (
        <div className="flex flex-col items-center justify-center gap-4">
            <h2 className="text-2xl font-bold">Mes Compétences</h2>
            <p>
                Maîtrise des technologies modernes pour garantir la fiabilité et
                l'évolutivité de vos projets :
            </p>
            <SkillsSection skills={skills} />
        </div>
    );
}
