<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Inspection extends Model
{
    use HasFactory;
    // Only these fields may be mass-assigned from request data.
    protected $fillable = ['facility_id','inspector_id','cleanliness_score','odor_score','waste_score','notes','inspected_at'];
    protected $casts = ['cleanliness_score'=>'float','odor_score'=>'float','waste_score'=>'float','inspected_at'=>'datetime'];
    public function facility() { return $this->belongsTo(Facility::class); }
}
