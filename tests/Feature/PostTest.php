<?php

use App\Models\Post;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected away from posts', function () {
    $this->get('/posts')->assertRedirect(route('login'));
});

test('authenticated users can view posts index', function () {
    $user = User::factory()->create();
    Post::factory()->count(2)->create();

    $this->actingAs($user)
        ->get(route('posts.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('posts/index'));
});

test('authenticated users can create posts', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post(route('posts.store'), [
        'title' => 'My first post',
        'content' => 'Post content goes here.',
    ]);

    $response->assertRedirect();

    $this->assertDatabaseHas('posts', [
        'user_id' => $user->id,
        'title' => 'My first post',
    ]);
});

test('users can view a post', function () {
    $user = User::factory()->create();
    $post = Post::factory()->create();

    $this->actingAs($user)
        ->get(route('posts.show', $post))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('posts/show'));
});

test('post owners see edit and delete actions', function () {
    $author = User::factory()->create();
    $post = Post::factory()->for($author)->create();

    $this->actingAs($author)
        ->get(route('posts.show', $post))
        ->assertInertia(fn (Assert $page) => $page
            ->component('posts/show')
            ->where('can.update', true)
            ->where('can.delete', true));
});

test('non-owners cannot edit or delete posts', function () {
    $author = User::factory()->create();
    $viewer = User::factory()->create();
    $post = Post::factory()->for($author)->create();

    $this->actingAs($viewer)
        ->get(route('posts.show', $post))
        ->assertInertia(fn (Assert $page) => $page
            ->component('posts/show')
            ->where('can.update', false)
            ->where('can.delete', false));
});

test('only the author can update a post', function () {
    $author = User::factory()->create();
    $otherUser = User::factory()->create();
    $post = Post::factory()->for($author)->create([
        'title' => 'Original',
    ]);

    $this->actingAs($otherUser)
        ->put(route('posts.update', $post), [
            'title' => 'Updated',
            'content' => $post->content,
        ])
        ->assertForbidden();

    $this->assertDatabaseHas('posts', [
        'id' => $post->id,
        'title' => 'Original',
    ]);
});

test('authors can update their posts', function () {
    $author = User::factory()->create();
    $post = Post::factory()->for($author)->create();

    $this->actingAs($author)
        ->put(route('posts.update', $post), [
            'title' => 'Updated title',
            'content' => 'Updated content',
        ])
        ->assertRedirect(route('posts.show', $post));

    $this->assertDatabaseHas('posts', [
        'id' => $post->id,
        'title' => 'Updated title',
        'content' => 'Updated content',
    ]);
});

test('only the author can delete a post', function () {
    $author = User::factory()->create();
    $otherUser = User::factory()->create();
    $post = Post::factory()->for($author)->create();

    $this->actingAs($otherUser)
        ->delete(route('posts.destroy', $post))
        ->assertForbidden();

    $this->assertDatabaseHas('posts', [
        'id' => $post->id,
    ]);
});

test('authors can delete their posts', function () {
    $author = User::factory()->create();
    $post = Post::factory()->for($author)->create();

    $this->actingAs($author)
        ->delete(route('posts.destroy', $post))
        ->assertRedirect(route('posts.index'));

    $this->assertDatabaseMissing('posts', [
        'id' => $post->id,
    ]);
});
