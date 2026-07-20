const API_URL = "https://jsonplaceholder.typicode.com";

export async function fetchUser(userId) {
    const response = await fetch (
        API_URL + "/users/" + userId
    );

    if(!response.ok) {
        throw new Error("Failed to fetch the user");
    }
    return response.json();
}

export async function fetchPosts(userId) {
    const response = await fetch(
        API_URL + "/posts?userId=" + userId
    );

    if(!response.ok) {
        throw new Error("Failed to fetch the posts");
    }
    return response.json();
}

export async function createPost(postData) {
    const response = await fetch(API_URL + "/posts", {
        method: "POST", headers: { "Content-Type": "application/json"},
        body: JSON.stringify(postData)
    });

    if(!response.ok) {
        throw new Error("Failed to create the post");
    }
    return response.json();
}