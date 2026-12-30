//import { getVisiblePosts } from "./render.js";
import { addPost, getPostById, getPosts, posts, updatePost, validatePost } from "./posts.js";
import { loadPosts, savePosts } from "./storage.js";
import { Post } from "./types.js";

// ==============================
// Data
// ==============================

let editingPostId: string | null = null;

// ==============================
// Application logic
// ==============================

// Storage


// ==============================
// Rendering
// ==============================

function showFormError(message: string): void {
  const errorElement = document.querySelector("#form-error");

  if (errorElement) {
    errorElement.textContent = message;
  }
}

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

function renderPosts(postList: Post[] = posts): void {
      const postListElement = document.querySelector("#post-list")

      if(! postListElement)
      {
            return;
      }

      postList.forEach(
            (post) => {
                  const postCard = createPostCard(post);
                  postListElement.append(postCard)
             }
      )

}

function renderApp(): void {
      renderPosts(getPosts())
}
// ==============================
// Rendering
// ==============================

function initializeFormEvents(): void {
      const newTaskButton = document.querySelector<HTMLButtonElement>("#create-post-button")

      const formSection = document.querySelector<HTMLElement>("#post-form-section")

      const form = document.querySelector<HTMLFormElement>("#guestbook-form")

      const authorName = document.querySelector<HTMLInputElement>("#name")

      const messageInput = document.querySelector<HTMLTextAreaElement>("#message")

      // Form submission

      if (
            form &&
            authorName &&
            messageInput
      ) {
            form.addEventListener("submit", (event) => {
                  event.preventDefault();

                  showFormError("");
                  //showFeedback("")

                  // Read from values

                  const name = authorName.value.trim()

                  const message = messageInput.value.trim()

                  // Validate post
                  const validationError = validatePost(
                        name,
                        message
                  )

                  if (validationError !== null) {
                        showFormError(validationError)

                        return;
                  }

                  // Create or update post
                  // need to create feedback message

                  let feedbackMessage: string

                  if (editingPostId !== null) {
                        const existingPost = getPostById(editingPostId)

                        if (!existingPost) {
                              showFormError("Task not found!")

                              return
                        }

                        updatePost(
                              editingPostId,
                              name,
                              message
                        );

                        feedbackMessage = "Post updated successfully!"
                  } else {
                        const post = addPost(
                              name,
                              message
                        )

                        if (!post) {
                              showFormError(
                                    "Could not create post!"
                              )

                              return;
                        }

                        feedbackMessage = "Task created successfully!"
                  }

                  renderApp()


            })
      }
}

function initializeEvents(): void {
      initializeFormEvents()
}

// ========================================
// Application
// ========================================

posts.push(...loadPosts())

initializeEvents()

renderApp()