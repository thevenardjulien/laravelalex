<?php

namespace App\Models;

use Database\Factories\SkillFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Skills extends Model
{
    use HasFactory;

    protected $fillable = ['title', 'category', 'img'];

    protected static function newFactory(): SkillFactory
    {
        return SkillFactory::new();
    }
}
