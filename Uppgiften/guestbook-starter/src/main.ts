import { getVisiblePosts } from "./render.js";
import { Post } from "./types.js";

// ==============================
// Data
// ==============================

export const posts: Post[] = [
  {
    id: "1",
    name: "example 1",
    message: "Lorem ipsum",
    createdAt: "13-2-02",
  },
  {
    id: "2",
    name: "example 2",
    message: "Lorem ipsum",
    createdAt: "13-2-02",
  },
];

let editingPostId: string | null = null;

const STORAGE_KEY = "guest-book-messages";

// ==============================
// Application logic
// ==============================

// Storage

function savePosts(): void {
  try {
    const json = JSON.stringify(posts);

    localStorage.setItem(STORAGE_KEY, json);
  } catch (error) {
    console.warn("Could not save messages", error);
  }
}

function loadPosts(): Post[] {
  try {
    const savedPosts = localStorage.getItem(STORAGE_KEY);

    if (savedPosts === null) {
      return [];
    }

    const parsedPosts: unknown = JSON.parse(savedPosts);

    if (!Array.isArray(parsedPosts)) {
      throw new Error("Stored tasks must be an array");
    }

    return parsedPosts;
  } catch (error) {
    console.warn("Could not load messages: ", error);
    return [];
  }
}

function validatePost(name: string, message: string): string | null {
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

function addPost(name: string, message: string): Post | undefined {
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

function getPosts(): Post[] {
  return posts;
}

function getPostById(id: string): Post | undefined {
  return posts.find((post) => post.id === id);
}

function updatePost(id: string, name: string, message: string): void {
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

addPost("momo","New message from momo")
renderApp()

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