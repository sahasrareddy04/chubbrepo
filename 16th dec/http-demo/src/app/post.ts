import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface Post {
  userId?: number;
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  getAllPosts(): Observable<Post[]> {
    return this.http
      .get<Post[]>(this.apiUrl)
      .pipe(catchError((err) => this.handleError(err, 'Failed to load posts')));
  }

  getPostById(id: number): Observable<Post> {
    if (!Number.isInteger(id) || id <= 0) {
      return throwError(() => new Error('Invalid post ID. Enter a positive number.'));
    }
    return this.http
      .get<Post>(`${this.apiUrl}/${id}`)
      .pipe(catchError((err) => this.handleError(err, `Failed to load post #${id}`)));
  }

  createPost(post: { title: string; body: string }): Observable<Post> {
    return this.http
      .post<Post>(this.apiUrl, { ...post, userId: 1 })
      .pipe(catchError((err) => this.handleError(err, 'Failed to create post')));
  }

  updatePost(post: Post): Observable<Post> {
    if (!Number.isInteger(post.id) || post.id <= 0) {
      return throwError(() => new Error('Invalid post ID for update.'));
    }
    return this.http
      .put<Post>(`${this.apiUrl}/${post.id}`, post)
      .pipe(catchError((err) => this.handleError(err, `Failed to update post #${post.id}`)));
  }

  deletePost(id: number): Observable<void> {
    if (!Number.isInteger(id) || id <= 0) {
      return throwError(() => new Error('Invalid post ID for deletion.'));
    }
    return this.http
      .delete<void>(`${this.apiUrl}/${id}`)
      .pipe(catchError((err) => this.handleError(err, `Failed to delete post #${id}`)));
  }

  private handleError(error: HttpErrorResponse, fallback: string): Observable<never> {
    if (error.status === 404) {
      return throwError(() => new Error('Post not found (404). Invalid or non-existent post ID.'));
    }
    return throwError(() => new Error(`${fallback}.`));
  }
}