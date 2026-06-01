<?php

use App\Http\Controllers\api\RegisterController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\LoginController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
})->name('home');




Route::get('login',[LoginController::class,'show'])->name('login');
Route::post('login/login',[LoginController::class,'login'])->name('login.login');
Route::post('logout',[LoginController::class,'logout'])->name('logout');


Route::get('user/index',[UserController::class,'index'])->name('users.index');
Route::get('user/create',[UserController::class,'create'])->name('user.create');
Route::post('user/store',[UserController::class,'store'])->name('user.store');
Route::get('user/edit/{id}',[UserController::class,'edit'])->name('user.edit');
Route::put('user/update/{id}',[UserController::class,'update'])->name('user.update');


//Route::resource('products',ProductController::class);
//Route::resource('categorys',CategoryController::class);

Route::get('categorys', [CategoryController::class, 'index']);
Route::get('products/index', [ProductController::class, 'index'])->name('products.index');



Route::middleware(['auth', 'admin'])->group(function () {
    Route::get('categorys/create', [CategoryController::class, 'create']);
    Route::post('categorys', [CategoryController::class, 'store'])->name('categorys.store');
    Route::put('categorys/{category}', [CategoryController::class, 'update']);
    Route::delete('categorys/{category}', [CategoryController::class, 'destroy']);



    Route::get('products/create',[ProductController::class,'create']);
    Route::post('products', [ProductController::class, 'store'])->name('products.store');
    Route::put('products/{product}', [ProductController::class, 'update']);
    Route::delete('products/{product}', [ProductController::class, 'destroy']);
});

Route::resource('carts', CartController::class);





Route::get('orders', [OrderController::class, 'index']);
Route::post('orders', [OrderController::class, 'store']);
Route::get('orders/{order}', [OrderController::class, 'show']);
Route::delete('orders/{order}', [OrderController::class, 'destroy']);
Route::patch('orders/{order}/status', [OrderController::class, 'updateStatus']);










Route::get('admin/orders', [OrderController::class, 'adminIndex']);



















Route::apiResource('register',RegisterController::class);