import { Post } from "./types"

import {
      getPosts
} from "./posts.js"

let editingPostId: string | null = null;

export function getEditingPostId(): string | null {
      return editingPostId;
}

export function showFormError(message: string): void {
  const errorElement = document.querySelector("#form-error");

  if (errorElement) {
    errorElement.textContent = message;
  }
}

/*function showStorageError(message: string) {
      const element = document.querySelector<HTMLElement>("")
}
*/
function createPostCard(post: Post): HTMLLIElement {
  const postCard = document.createElement("li");

  postCard.classList.add("post-card");

  postCard.dataset.postId = post.id;

  // Post header

  const header = document.createElement("div");

  header.classList.add("post-header");

  const content = document.createElement("div");

  const title = document.createElement("h3");

  title.textContent = post.name;

  const description = document.createElement("p");

  description.classList.add("post-message");

  description.textContent = post.message ?? "No message provided";

  content.append(title, description);

  header.append(content);

  postCard.append(header);

  // Created at date

  const createdDate = document.createElement("p");

  createdDate.classList.add("post-date");

  const formattedDate = new Date(post.createdAt).toLocaleDateString("sv-SE");

  createdDate.textContent = `Created: ${formattedDate}`;

  postCard.append(createdDate);

  // Edit post
  /*const editButton = document.createElement("button")

      editButton.type = "button"

      editButton.textContent = "Edit"

      editButton.classList.add("button")

      editButton.setAttribute("aria-label", `Èdit ${post.name}`);

      editButton.addEventListener("click", ()=>{
            
      })*/

  // Delete button
  /*
  const deleteButton = document.createElement("button")

  deleteButton.type = "button"*/

  return postCard;
}


function renderPosts(postList: Post[] = getPosts()): void {
  const postListElement = document.querySelector("#post-list");

  if (!postListElement) {
    return;
  }

  postList.forEach((post) => {
    const postCard = createPostCard(post);
    postListElement.append(postCard);
  });
}

export function renderApp(): void {
  renderPosts(getPosts());
}