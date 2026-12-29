<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;

class StoreInspectionRequest extends FormRequest
{
    public function authorize(): bool { return true; } // Add auth/policy checks in production.
    public function rules(): array { return ['facility_id'=>['required','exists:facilities,id'],'inspector_id'=>['required','integer'],'cleanliness_score'=>['required','numeric','between:0,10'],'odor_score'=>['required','numeric','between:0,10'],'waste_score'=>['required','numeric','between:0,10'],'notes'=>['nullable','string','max:1000'],'inspected_at'=>['nullable','date']]; }
}
