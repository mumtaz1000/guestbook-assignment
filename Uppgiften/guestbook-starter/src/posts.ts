import { Post } from "./types.js"
import { savePosts } from "./storage.js"

export const posts: Post[] = [];

export function validatePost(name: string, message: string): string | null {
  if (name.trim() === "") {
    return "Author name cannot be empty!";
  }

  if (message.trim() === "") {
    return "Message cannot be empty!";
  }

  if (message && message.trim().length > 300) {
    return "cannot exceed 300 characters!";
  }
  return null;
}

export function addPost(name: string, message: string): Post | undefined {
  const validationError = validatePost(name, message);

  if (validationError !== null) {
    console.log(validationError);
    return undefined;
  }

  const post: Post = {
    id: crypto.randomUUID(),
    name: name.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };

  posts.push(post);

  savePosts();

  console.log(`Post created by ${post.name}`);

  return post;
}

export function getPosts(): Post[] {
  return posts;
}

export function getPostById(id: string): Post | undefined {
  return posts.find((post) => post.id === id);
}

export function updatePost(id: string, name: string, message: string): void {
  const post = getPostById(id);

  if (!post) {
    console.log("Post not found!");
    return;
  }

  const validationError = validatePost(name, message);

  if (validationError !== null) {
    console.log(validationError);
    return;
  }

  post.name = name.trim();
  post.message = message.trim();

  savePosts();

  console.log(`Post updated: ${post.name}`);
}

function removePost(id: string): void {
  const index = posts.findIndex((post) => post.id === id);

  if (index === -1) {
    console.log("Post not found!");
    return;
  }

  const removePost = posts[index];

  posts.splice(index, 1);

  savePosts();

  console.log(`Post removed: ${removePost.name}`);
}

function getPostCount(postList: Post[] = posts): number {
  return postList.length;
}

function getBackup(): Post[] {
  return structuredClone(posts);
}


export function initializePosts(initializePosts: Post[]): void {
  posts.length = 0;
  posts.push(...initializePosts)
}