//import { getVisiblePosts } from "./render.js";
import { initializeFormEvents } from "./events.js";
import { addPost, getPostById, initializePosts, updatePost, validatePost } from "./posts.js";
import { renderApp, showFormError } from "./render.js";
import { loadPosts} from "./storage.js";

// ==============================
// Data
// ==============================

// ==============================
// Rendering
// ==============================

function initializeEvents(): void {
      initializeFormEvents()
}

// ========================================
// Application
// ========================================


initializePosts(loadPosts())

initializeEvents()

renderApp()