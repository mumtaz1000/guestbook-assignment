import type { Post } from "./types.js";

import { getPosts,
      getPostCount
 } from "./posts";

function createPostCard(post: Post): HTMLElement{

      const card = document.createElement("li")
      card.className = "message-card";
      card.dataset.messageId = post.id

      const header = document.createElement("div")
      header.className = "message-header";

      const text = document.createElement("div");

      const title = document.createElement("h3")
      title.textContent = post.name;

      const description = document.createElement("p")
      description.className = "message-description";
      description.textContent = post.message || "No message provided";

      text.append(title, description)

      return text
}

export function renderPosts(postList: Post[] = getPosts()): void {
      const list = document.querySelector("#post-list")
      //const count = document.querySelector<HTMLElement>("#entry-count")
      //const emptyState = document.querySelector<HTMLElement>("#empty-state")

      if(!list )
      {
            return;
      }

      //list.replaceChildren();

      const postCount = getPostCount(postList);
      /*count.textContent = `${postCount} ${postCount === 1 ? "message" : "messages"}`;

      emptyState.hidden = postCount > 0;
      emptyState.textContent = getPostCount() === 0
            ? "No messages available."
        : "No messages match your filters.";
*/
        for (const message of postList) {
            list.append(createPostCard(message))
        }

}

export function getVisiblePosts(): Post[] {
      return getPosts();
}

export function renderApp(): void {
  renderPosts(getVisiblePosts());
}
