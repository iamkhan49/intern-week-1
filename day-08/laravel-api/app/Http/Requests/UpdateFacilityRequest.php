<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;

class UpdateFacilityRequest extends FormRequest
{
    public function authorize(): bool { return true; } // Add auth/policy checks in production.
    public function rules(): array { return ['department_id'=>['sometimes','nullable','integer'],'name'=>['sometimes','string','max:255'],'type'=>['sometimes','string','max:100'],'location'=>['sometimes','string','max:255'],'cleanliness_score'=>['sometimes','numeric','between:0,10'],'status'=>['sometimes','in:good,needs_attention,poor'],'last_cleaned_at'=>['sometimes','nullable','date']]; }
}
