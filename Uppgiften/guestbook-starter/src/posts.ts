import { Post } from "./types.js"

export const posts: Post[] = [{
      id: "1",
      name: "example 1",
      message: "Lorem ipsum",
      createdAt: "13-2-02"
},{
      id: "2",
      name: "example 1",
      message: "Lorem ipsum",
      createdAt: "13-2-02"
}]

export function getPosts(): Post[] {
      return posts;
}

export function getPostCount(
      postList: Post[] = posts
): number {
      return postList.length;
}