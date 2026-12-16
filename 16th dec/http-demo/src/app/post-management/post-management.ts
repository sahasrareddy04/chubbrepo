import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs/operators';
import { Post, PostService } from '../post';

@Component({
  selector: 'app-post-management',
  imports: [FormsModule],
  templateUrl: './post-management.html',
  styleUrl: './post-management.css',
})
export class PostManagement implements OnInit {
  private readonly postService = inject(PostService);
  private readonly destroyRef = inject(DestroyRef);

  posts = signal<Post[]>([]);
  selectedPost = signal<Post | null>(null);
  loading = signal(false);
  error = signal<string | null>(null);
  message = signal<string | null>(null);

  searchId = signal('');
  editingId = signal<number | null>(null);
  title = signal('');
  body = signal('');

  isEditing = computed(() => this.editingId() !== null);
  postCount = computed(() => this.posts().length);

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.clearStatus();
    this.loading.set(true);

    this.postService
      .getAllPosts()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: (data) => {
          this.posts.set(data);
          this.message.set(`Loaded ${data.length} posts.`);
        },
        error: (err: Error) => this.error.set(err.message),
      });
  }

  getPostById(): void {
    this.clearStatus();
    const id = Number(this.searchId().trim());

    if (!this.searchId().trim() || !Number.isInteger(id) || id <= 0) {
      this.selectedPost.set(null);
      this.error.set('Invalid post ID. Please enter a positive number.');
      return;
    }

    this.loading.set(true);

    this.postService
      .getPostById(id)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: (post) => {
          this.selectedPost.set(post);
          this.message.set(`Found post #${post.id}.`);
        },
        error: (err: Error) => {
          this.selectedPost.set(null);
          this.error.set(err.message);
        },
      });
  }

  savePost(): void {
    this.clearStatus();
    const titleVal = this.title().trim();
    const bodyVal = this.body().trim();

    if (!titleVal || !bodyVal) {
      this.error.set('Title and body are required.');
      return;
    }

    const editId = this.editingId();
    this.loading.set(true);

    if (editId !== null) {
      this.postService
        .updatePost({ id: editId, title: titleVal, body: bodyVal, userId: 1 })
        .pipe(
          takeUntilDestroyed(this.destroyRef),
          finalize(() => this.loading.set(false))
        )
        .subscribe({
          next: (updated) => {
            this.posts.update((list) =>
              list.map((p) => (p.id === editId ? { ...p, ...updated, id: editId } : p))
            );
            if (this.selectedPost()?.id === editId) {
              this.selectedPost.set({ id: editId, title: titleVal, body: bodyVal, userId: 1 });
            }
            this.message.set(`Post #${editId} updated.`);
            this.resetForm();
          },
          error: (err: Error) => this.error.set(err.message),
        });
    } else {
      this.postService
        .createPost({ title: titleVal, body: bodyVal })
        .pipe(
          takeUntilDestroyed(this.destroyRef),
          finalize(() => this.loading.set(false))
        )
        .subscribe({
          next: (created) => {
            const maxId = this.posts().reduce((max, p) => Math.max(max, p.id), 0);
            const newPost: Post = {
              ...created,
              id: created.id > maxId ? created.id : maxId + 1,
            };
            this.posts.update((list) => [newPost, ...list]);
            this.message.set(`Post #${newPost.id} created.`);
            this.resetForm();
          },
          error: (err: Error) => this.error.set(err.message),
        });
    }
  }

  editPost(post: Post): void {
    this.clearStatus();
    this.editingId.set(post.id);
    this.title.set(post.title);
    this.body.set(post.body);
  }

  deletePost(id: number): void {
    this.clearStatus();
    this.loading.set(true);

    this.postService
      .deletePost(id)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: () => {
          this.posts.update((list) => list.filter((p) => p.id !== id));
          if (this.selectedPost()?.id === id) {
            this.selectedPost.set(null);
          }
          if (this.editingId() === id) {
            this.resetForm();
          }
          this.message.set(`Post #${id} deleted.`);
        },
        error: (err: Error) => this.error.set(err.message),
      });
  }

  resetForm(): void {
    this.editingId.set(null);
    this.title.set('');
    this.body.set('');
  }

  private clearStatus(): void {
    this.error.set(null);
    this.message.set(null);
  }
}