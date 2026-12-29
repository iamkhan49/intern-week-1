<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;

class StoreFacilityRequest extends FormRequest
{
    public function authorize(): bool { return true; } // Add auth/policy checks in production.
    public function rules(): array { return ['department_id'=>['nullable','integer'],'name'=>['required','string','max:255'],'type'=>['required','string','max:100'],'location'=>['required','string','max:255'],'cleanliness_score'=>['required','numeric','between:0,10'],'status'=>['required','in:good,needs_attention,poor'],'last_cleaned_at'=>['nullable','date']]; }
}
