<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;

class LoginController extends Controller
{
    //
    public function show(){
        return view('login.create');
    }
    public function login(Request $request){
        $email = $request->email;
        $password = $request->password;

        $xze = ['email'=>$email , 'password'=>$password];

        if(Auth::attempt($xze)){
           $request->session()->regenerate();

           return response()->json([
               'message' => 'Login réussi',
               'user'    => Auth::user()
           ]);

        }else{
            return response()->json([
                 'message' => 'Email ou mot de passe incorrect'
            ], 401);
        }




        
    }

    public function logout(Request $request){
        Auth::logout();
        
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        
        return to_route('home');
    }
}
