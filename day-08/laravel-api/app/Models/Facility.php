<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Facility extends Model
{
    use HasFactory;
    // Only these fields may be mass-assigned from request data.
    protected $fillable = ['department_id','name','type','location','cleanliness_score','status','last_cleaned_at'];
    protected $casts = ['cleanliness_score' => 'float', 'last_cleaned_at' => 'datetime'];
    public function inspections() { return $this->hasMany(Inspection::class); }
    public function complaints() { return $this->hasMany(Complaint::class); }
}
