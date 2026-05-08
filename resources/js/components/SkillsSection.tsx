export default function SkillsSection({ skills }: { skills: string[] }) {
    return (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {skills.map((skill: any) => (
                <div key={skill.title}>
                    <img
                        src={skill.img}
                        alt={skill.title}
                        className="rounded-lg"
                    />
                    <h2 className="text-2xl font-bold">{skill.title}</h2>
                </div>
            ))}
        </div>
    );
}
