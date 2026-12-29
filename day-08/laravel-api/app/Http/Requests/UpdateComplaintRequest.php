<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;

class UpdateComplaintRequest extends FormRequest
{
    public function authorize(): bool { return true; } // Add auth/policy checks in production.
    public function rules(): array { return ['facility_id'=>['sometimes','exists:facilities,id'],'reported_by'=>['sometimes','nullable','integer'],'category'=>['sometimes','string','max:100'],'description'=>['sometimes','string','max:1000'],'priority'=>['sometimes','in:low,medium,high'],'status'=>['sometimes','in:open,in_progress,resolved']]; }
}
