<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class AddProfileFreelancerRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    
public function rules(): array
{
    return [
        'title' => 'required|string|max:255',
        'skills' => 'required|array|min:1',
        'skills.*' => 'string|max:100',
        'portfolio' => 'nullable|url',
        'location' => 'nullable|string|max:255',
        'hourlyRate' => 'required|numeric|min:0',
        'experience' => 'required|string',
        'bio' => 'nullable|string|max:500',
        'availability' => 'required|in:available,busy,part-time',
        'services' => 'required|array|min:1',
        'services.*' => 'string|max:100',
        'category' => 'required|string'
    ];
}

}
