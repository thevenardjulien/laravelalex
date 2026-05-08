<?php

namespace Database\Factories;

use App\Models\Skills;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Skills>
 */
class SkillFactory extends Factory
{
    protected $model = Skills::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => $this->faker->word(),
            'category' => $this->faker->randomElement(['dev', 'design', 'marketing']),
            'img' => 'https://picsum.photos/200/300?random=' . $this->faker->unique()->numberBetween(1, 10000),
       
       
        ];
    }
}
