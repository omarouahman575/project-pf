<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    //
    public function index()
    {
        //
        $users = User::all();

        return view('user.index',compact('users'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
        return view('user.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        $form = $request->validate([
            'name'=> 'required',
            'email'=> 'required',
            'password'=> 'required',
            'image'=>'image|mimes:png,jpg,svg'
        ]);
        $form['password']=Hash::make($request->password);



        if($request->hasFile('image')){
            $form['image']=$request->file('image')->store('users', 'public');
        }

        $user = User::create($form);
        return response()->json([
           'message' => 'Compte créé avec succès',
           'user'=> $user
           
        ], 201);
    }

    public function edit(Request $request){
        $user = User::findOrFail($request->id);
        return view('user.edit',compact('user'));
    }
    
    public function update(Request $request ){
        $user = User::findOrFail($request->route('id'));
        $form = $request->validate([
            'name'=> 'required',
            'email'=> 'required',
            'image'=>'image|mimes:png,jpg,svg'
        ]);
        // $form['password']=Hash::make($request->password);



        if($request->hasFile('image')){
            $form['image']=$request->file('image')->store('users', 'public');
        }

        $user->update($form);

        // return to_route('users.index');
        return response()->json([
            'message'=> ' vous avez bien modifier l user',
            'user'    => $user

        ]);
    }
    

}
