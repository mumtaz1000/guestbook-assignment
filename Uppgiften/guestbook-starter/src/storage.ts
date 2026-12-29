import { posts } from "./posts.js"
import { Post } from "./types.js"

const STORAGE_KEY = "guest-book-messages";

export function savePosts(): void {
  try {
    const json = JSON.stringify(posts);

    localStorage.setItem(STORAGE_KEY, json);
  } catch (error) {
    console.warn("Could not save messages", error);
  }
}

export function loadPosts(): Post[] {
  try {
    const savedPosts = localStorage.getItem(STORAGE_KEY);

    if (savedPosts === null) {
      return [];
    }

    const parsedPosts: unknown = JSON.parse(savedPosts);

    if (!Array.isArray(parsedPosts)) {
      throw new Error("Stored posts must be an array");
    }

    return parsedPosts;

  } catch (error) {
    console.warn("Could not load messages: ", error);
    return [];
  }
}