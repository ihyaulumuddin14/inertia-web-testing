<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('dashboard', [
            'posts' => Post::query()
                ->with('user:id,name')
                ->latest()
                ->get([
                    'id',
                    'user_id',
                    'title',
                    'content',
                    'created_at',
                ]),
        ]);
    }
}