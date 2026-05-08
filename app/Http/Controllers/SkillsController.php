<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Skills;

class SkillsController extends Controller
{
    public function index() {
        $skills = Skills::all();
        return Inertia::render('skillslist', [
            'skills' => $skills,
        ]);
    }

    public function create() {
        return Inertia::render('Skills/SkillsCreate');
    }

    public function store()
    {
        $validated = request()->validate([
            'title' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:255'],
            'img' => ['nullable', 'string', 'max:2048'],
        ]);

        Skills::create($validated);

        return redirect()->route('skills.index');
    }

    public function update(Skills $skill)
    {
        $validated = request()->validate([
            'title' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:255'],
            'img' => ['nullable', 'string', 'max:2048'],
        ]);

        $skill->update($validated);

        return redirect()->route('skills.index');
    }

    public function delete(Skills $skill)
    {
        $skill->delete();
        return redirect()->route('skills.index');
    }
}
