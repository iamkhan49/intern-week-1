<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Complaint extends Model
{
    use HasFactory;
    // Only these fields may be mass-assigned from request data.
    protected $fillable = ['facility_id','reported_by','category','description','priority','status'];
    protected $casts = [];
    public function facility() { return $this->belongsTo(Facility::class); }
}
