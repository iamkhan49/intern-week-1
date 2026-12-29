<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;

class StoreComplaintRequest extends FormRequest
{
    public function authorize(): bool { return true; } // Add auth/policy checks in production.
    public function rules(): array { return ['facility_id'=>['required','exists:facilities,id'],'reported_by'=>['nullable','integer'],'category'=>['required','string','max:100'],'description'=>['required','string','max:1000'],'priority'=>['sometimes','in:low,medium,high'],'status'=>['sometimes','in:open,in_progress,resolved']]; }
}
