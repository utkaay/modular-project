import {
    fetchUser,
    fetchPosts,
    createPost,
    formatDate,
    formatCurrency
} from "./utils/index.js";

import UserCard from "./components/UserCard.js";

const app = document.querySelector("#app");

async function startApplication() {
    app.innerHTML = "<p> Loading... </p>";

    try {
        const user = await fetchUser(1);
        const userId = user?.id ?? 1;
        const posts = await fetchPosts(userId);
        const safePosts = posts ?? [];
        const postElements = safePosts.slice(0, 5).map(function (post) {
            const title = post?.title ?? "Untitled Post";

            return `
            <li>
            ${title}
            </li>
            `;
        }).join("");

        app.innerHTML = `
        ${UserCard(user)}
        
        <section>
        <h2> User Posts </h2>
        <p> Total Posts: ${safePosts.length} </p>
        <p> Loaded on: ${formatDate(new Date())} </p>
        <p> Example account value: ${formatCurrency(19.99)} </p>
        <ul> ${postElements} </ul>
        </section>

        <section>
        <h2> Create a post </h2>
        <form id="postForm">
        <label for = "postTitle"> Title: </label>
        <input type = "text" id="postTitle" required>
        <label for = "postBody"> Content: </label>
        <textarea id="postBody" required> </textarea>
        <button type="submit"> Create Post </button>
        </form>

        <p id="postMessage"></p>
        </section>
        `;


        const postForm = document.querySelector("#postForm");
        const postMessage = document.querySelector("#postMessage");

        postForm.addEventListener("submit", async function (event) {
            event.preventDefault();

            const title = document.querySelector("#postTitle").value;
            const body = document.querySelector("#postBody").value;

            postMessage.textContent = "Creating post...";

            try {
                const newPost = await  createPost ({
                    title: title,
                    body: body,
                    userId: userId
                });

                const newPostId = newPost?.id ?? "Unknown";

                postMessage.textContent = "Post created successfully. Post ID: " +newPostId;
                postForm.reset();
            } 
            catch (error){
                console.error(error);
                
                postMessage.textContent = "The post could not be created.";
            }
        });
    }   
    catch (error) {
        console.error(error);

        app.innerHTML = `
        <p> The application could not load. Please try again. </p>
        `;
    }
}
startApplication();