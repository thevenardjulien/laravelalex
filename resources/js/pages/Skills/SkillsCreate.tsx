import { Form } from '@inertiajs/react';

export default function SkillsCreate() {
    return (
        <Form
            className="flex flex-col gap-4 p-4"
            action="/skills/store"
            method="post"
        >
            <input
                className="rounded-md border border-gray-300 p-2"
                type="text"
                name="title"
                placeholder="Title"
            />
            <input
                className="rounded-md border border-gray-300 p-2"
                type="text"
                name="category"
                placeholder="Category"
            />
            <input
                className="rounded-md border border-gray-300 p-2"
                type="text"
                name="img"
                placeholder="Image"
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
