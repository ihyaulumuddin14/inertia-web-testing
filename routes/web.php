<?php

use App\Http\Controllers\PostController;
use App\Models\Post;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware('auth')->group(function () {
    Route::inertia('dashboard', 'dashboard', [
        'posts' => Post::query()
            ->with('user:id,name')
            ->latest()
            ->get(['id', 'user_id', 'title', 'content', 'created_at']),
    ])->name('dashboard');
    Route::resource('posts', PostController::class);
});
