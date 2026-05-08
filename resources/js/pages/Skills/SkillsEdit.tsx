import { Form } from '@inertiajs/react';

export default function SkillsEdit({ skill }: { skill: any }) {
    return (
        <Form
            className="flex flex-col gap-4 p-4"
            action={`/skills/update/${skill.id}`}
            method="put"
        >
            <input
                className="rounded-md border border-gray-300 p-2"
                type="text"
                name="title"
                placeholder="Title"
                defaultValue={skill.title}
            />
            <input
                className="rounded-md border border-gray-300 p-2"
                type="text"
                name="category"
                placeholder="Category"
                defaultValue={skill.category}
            />
            <input
                className="rounded-md border border-gray-300 p-2"
                type="text"
                name="img"
                placeholder="Image"
                defaultValue={skill.img}
            />
            <button
                className="rounded-md bg-blue-500 p-2 text-white"
                type="submit"
            >
                Create
            </button>
        </Form>
    );
}
