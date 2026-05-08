import { router } from '@inertiajs/react';

export default function SkillsList({ skills }: { skills: any }) {
    return (
        <div className="flex flex-col gap-4 p-4">
            <h1 className="text-2xl font-bold">Skills List</h1>
            <div className="grid grid-cols-3 gap-4">
                {skills.map((skill: any) => (
                    <div key={skill.id}>
                        <h2 className="text-lg font-bold">{skill.title}</h2>
                        <p className="text-sm text-gray-500">
                            {skill.category}
                        </p>
                        <img src={skill.img} alt={skill.title} />
                        <button
                            onClick={() =>
                                router.delete(`/skills/delete/${skill.id}`)
                            }
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
