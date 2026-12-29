<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;

class UpdateInspectionRequest extends FormRequest
{
    public function authorize(): bool { return true; } // Add auth/policy checks in production.
    public function rules(): array { return ['facility_id'=>['sometimes','exists:facilities,id'],'inspector_id'=>['sometimes','integer'],'cleanliness_score'=>['sometimes','numeric','between:0,10'],'odor_score'=>['sometimes','numeric','between:0,10'],'waste_score'=>['sometimes','numeric','between:0,10'],'notes'=>['sometimes','nullable','string','max:1000'],'inspected_at'=>['sometimes','nullable','date']]; }
}
