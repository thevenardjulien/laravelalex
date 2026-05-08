<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SkillsController;
use App\Models\Skills;

Route::inertia('/', 'welcome', [
    'skillsdev' => Skills::where('category', 'dev')->orderBy('created_at', 'desc')->get(),
])->name('home');

Route::get('/skills', [SkillsController::class, 'index'])->name('skills.index');
Route::get('/skills/create', [SkillsController::class, 'create'])->name('skills.create');
Route::post('/skills/store', [SkillsController::class, 'store'])->name('skills.store');
Route::get('/skills/edit/{skill}', [SkillsController::class, 'edit'])->name('skills.edit');
Route::put('/skills/update/{skill}', [SkillsController::class, 'update'])->name('skills.update');
Route::delete('/skills/delete/{skill}', [SkillsController::class, 'delete'])->name('skills.delete');

Route::post('/skills', [SkillsController::class, 'store'])->name('skills.store');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
