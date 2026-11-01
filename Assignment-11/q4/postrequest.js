
const API_URL = "https://jsonplaceholder.typicode.com/posts";

const status = document.getElementById("status");
const result = document.getElementById("result");

// Reusable function for API requests
async function sendRequest(url, method, body = null) {

    const options = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    // Convert object into JSON before sending
    if (body !== null) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);

    console.log("Status Code:", response.status);

    if (!response.ok) {
        throw new Error("Request failed!");
    }

    return response.json();
}


// POST - Create a new post
async function createPost() {

    try {

        const title = document.getElementById("title").value;
        const body = document.getElementById("content").value;
        const userId = Number(document.getElementById("userId").value);

        if (title === "" || body === "" || !userId) {
            status.textContent = "Please fill all fields!";
            return;
        }

        const post = {
            title: title,
            body: body,
            userId: userId
        };

        status.textContent = "Creating post...";

        const data = await sendRequest(API_URL, "POST", post);

        status.textContent = "Post created successfully! Status: 201";
        result.textContent = JSON.stringify(data, null, 2);

    }
    catch (error) {

        status.textContent = "Error creating post!";
        result.textContent = error.message;

    }
}


// PUT - Replace the complete post
async function updatePost() {

    try {

        const post = {
            id: 1,
            title: "Updated Post Title",
            body: "This is the updated post content.",
            userId: 1
        };

        status.textContent = "Updating post...";

        const data = await sendRequest(API_URL + "/1", "PUT", post);

        status.textContent = "Post updated successfully! Status: 200";
        result.textContent = JSON.stringify(data, null, 2);

    }
    catch (error) {

        status.textContent = "Error updating post!";
        result.textContent = error.message;

    }
}


// PATCH - Update only the title
async function patchPost() {

    try {

        const post = {
            title: "Only the title has been changed"
        };

        status.textContent = "Updating title...";

        const data = await sendRequest(API_URL + "/1", "PATCH", post);

        status.textContent = "Title updated successfully! Status: 200";
        result.textContent = JSON.stringify(data, null, 2);

    }
    catch (error) {

        status.textContent = "Error updating title!";
        result.textContent = error.message;

    }
}


// DELETE - Delete post
async function deletePost() {

    try {

        status.textContent = "Deleting post...";

        const data = await sendRequest(API_URL + "/1", "DELETE");

        status.textContent = "Post deleted successfully! Status: 200";
        result.textContent = JSON.stringify(data, null, 2);

    }
    catch (error) {

        status.textContent = "Error deleting post!";
        result.textContent = error.message;

    }
}
