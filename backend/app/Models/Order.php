<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    //
    protected $fillable = [
        'user_id',
        'designation',
        'address',
        'quantity',
        'montant',
        'total_ht',
        'tva',
        'total_ttc',
        'status',
    ];
    public function user(){
        return $this->belongsTo(User::class);
    }
}
