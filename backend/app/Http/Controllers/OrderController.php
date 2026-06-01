<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        try{

            $orders = Order::where('user_id', $request->user_id)
                           ->with('user')
                           ->latest()
                           ->get();
    
            return response()->json([
                'orders' => $orders
            ]);
        }catch (\Exception $e) {
             return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function store(Request $request)
    {
        $request->validate([
            'user_id'     => 'required|exists:users,id',
            'designation' => 'required|string',
            'address'     => 'required|string',
            'quantity'    => 'required|integer|min:1',
            'montant'     => 'required|numeric',
        ]);

        $total_ht  = $request->montant * $request->quantity;
        $tva       = $total_ht * 0.20;
        $total_ttc = $total_ht + $tva;

        $order = Order::create([
            'user_id'     => $request->user_id,
            'designation' => $request->designation,
            'address'     => $request->address,
            'quantity'    => $request->quantity,
            'montant'     => $request->montant,
            'total_ht'    => $total_ht,
            'tva'         => $tva,
            'total_ttc'   => $total_ttc,
            'status'      => 'en attente',
        ]);

        return response()->json([
            'message' => 'Commande créée avec succès',
            'order'   => $order
        ], 201);
    }

    public function show(Order $order)
    {
        return response()->json($order->load('user'));
    }

    public function updateStatus(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|in:en attente,confirmée,livrée,annulée'
        ]);

        $order->update(['status' => $request->status]);

        return response()->json([
            'message' => 'Statut mis à jour',
            'order'   => $order->fresh()
        ]);
    }


    

    public function destroy(Order $order)
    {
        $order->delete();

        return response()->json([
            'message' => 'Commande supprimée'
        ]);
    }

    public function adminIndex()
    {
       $orders = Order::with('user')->latest()->get();
       return response()->json(['orders' => $orders]);
    }
}