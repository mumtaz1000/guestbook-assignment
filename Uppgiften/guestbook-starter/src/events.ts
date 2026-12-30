import {
      addPost,
      updatePost,
      validatePost,
      getPostById
      
} from "./posts.js"

import { getEditingPostId, showFormError, renderApp } from "./render.js";

const editingPostId = getEditingPostId();

export function initializeFormEvents(): void {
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

export function initializeEvents(): void {
      initializeFormEvents()
}


