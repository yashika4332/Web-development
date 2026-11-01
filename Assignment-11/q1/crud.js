
const form = document.querySelector("#createForm");
const refreshButton = document.querySelector("#refreshPosts");

const titleField = document.querySelector("#postTitle");
const userField = document.querySelector("#authorId");
const bodyField = document.querySelector("#postBody");

const display = document.querySelector("#postDisplay");
const feedback = document.querySelector("#feedback");
const totalPosts = document.querySelector("#totalPosts");

const url = "https://jsonplaceholder.typicode.com/posts";

let postData = [];

// Show messages 

function showMessage(message, error = false) {
    feedback.textContent = message;

    feedback.style.backgroundColor = error ? "#fee2e2" : "#edf5ee";
    feedback.style.color = error ? "#991b1b" : "#35664d";
}

// Display HTTP

function checkStatus(response) {
    console.log("HTTP Status:", response.status);
}

// GET

async function loadPosts() {

    showMessage("Loading posts...");

    try {

        const response = await fetch(url + "?_limit=6");

        checkStatus(response);

        if (!response.ok) {
            throw new Error("Unable to retrieve posts.");
        }

        postData = await response.json();

        displayPosts();

        showMessage("Posts loaded successfully! Status: " + response.status);

    }

    catch (error) {

        console.log(error.message);
        showMessage(error.message, true);

    }
}

// POST

async function createPost(event) {

    event.preventDefault();

    const newData = {
        title: titleField.value.trim(),
        body: bodyField.value.trim(),
        userId: Number(userField.value)
    };

    if (!newData.title || !newData.body || !newData.userId) {
        showMessage("Please fill in all fields correctly.", true);
        return;
    }

    showMessage("Creating your post...");

    try {

        const response = await fetch(url, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(newData)

        });

        checkStatus(response);

        if (!response.ok) {
            throw new Error("Post creation failed.");
        }

        const result = await response.json();

        postData.unshift(result);

        displayPosts();

        showMessage("Post created successfully! New ID: " + result.id);

        form.reset();
        userField.value = 1;

    }

    catch (error) {

        console.log(error.message);
        showMessage(error.message, true);

    }
}

// PUT

async function updatePost(id) {

    const selected = postData.find(item => item.id === id);

    const newTitle = prompt("Enter updated title:", selected.title);

    if (newTitle === null) return;

    const newBody = prompt("Enter updated content:", selected.body);

    if (newBody === null) return;

    const newUserId = prompt("Enter updated user ID:", selected.userId);

    if (newUserId === null) return;

    if (!newTitle.trim() || !newBody.trim() ||
        !Number.isInteger(Number(newUserId)) || Number(newUserId) < 1) {

        showMessage("Please enter valid post details.", true);
        return;
    }

    const updatedData = {
        id: id,
        title: newTitle.trim(),
        body: newBody.trim(),
        userId: Number(newUserId)
    };

    showMessage("Updating complete post...");

    try {

        const response = await fetch(url + "/" + id, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(updatedData)

        });

        checkStatus(response);

        if (!response.ok) {
            throw new Error("Post update failed.");
        }

        const result = await response.json();

        postData = postData.map(item =>
            item.id === id ? result : item
        );

        displayPosts();

        showMessage("Post " + id + " completely updated using PUT.");

    }

    catch (error) {

        console.log(error.message);
        showMessage(error.message, true);

    }
}

// PATCH

async function editPost(id, property) {

    const selected = postData.find(item => item.id === id);

    const updatedValue = prompt(
        "Enter new " + property + ":",
        selected[property]
    );

    if (updatedValue === null) return;

    if (!updatedValue.trim()) {
        showMessage("Field cannot be empty.", true);
        return;
    }

    showMessage("Updating " + property + "...");

    try {

        const response = await fetch(url + "/" + id, {

            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                [property]: updatedValue.trim()
            })

        });

        checkStatus(response);

        if (!response.ok) {
            throw new Error("Partial update failed.");
        }

        const result = await response.json();

        postData = postData.map(item =>
            item.id === id ? { ...item, ...result } : item
        );

        displayPosts();

        showMessage(property + " updated successfully using PATCH.");

    }

    catch (error) {

        console.log(error.message);
        showMessage(error.message, true);

    }
}

// DELETE

async function removePost(id) {

    const answer = confirm("Do you want to delete post " + id + "?");

    if (!answer) return;

    showMessage("Deleting post...");

    try {

        const response = await fetch(url + "/" + id, {

            method: "DELETE"

        });

        checkStatus(response);

        if (!response.ok) {
            throw new Error("Post deletion failed.");
        }

        postData = postData.filter(item => item.id !== id);

        displayPosts();

        showMessage("Post deleted successfully!");

    }

    catch (error) {

        console.log(error.message);
        showMessage(error.message, true);

    }
}

// button

function makeButton(text, className, action) {

    const button = document.createElement("button");

    button.textContent = text;
    button.className = className;
    button.type = "button";

    button.addEventListener("click", action);

    return button;
}

// Display 

function displayPosts() {

    display.replaceChildren();

    totalPosts.textContent = postData.length + " posts";

    if (postData.length === 0) {

        display.textContent = "No posts available.";
        return;

    }

    postData.forEach(item => {

        const card = document.createElement("article");
        card.className = "post-card";

        const information = document.createElement("div");
        information.className = "post-meta";
        information.textContent =
            "Post #" + item.id + " | User #" + item.userId;

        const heading = document.createElement("h3");
        heading.textContent = item.title;

        const content = document.createElement("p");
        content.textContent = item.body;

        const actions = document.createElement("div");
        actions.className = "post-buttons";

        actions.append(
            makeButton("PUT Update", "update", () => updatePost(item.id)),
            makeButton("PATCH Title", "partial", () => editPost(item.id, "title")),
            makeButton("PATCH Body", "partial", () => editPost(item.id, "body")),
            makeButton("DELETE", "remove", () => removePost(item.id))
        );

        card.append(information, heading, content, actions);

        display.appendChild(card);

    });

}

// Event listeners

form.addEventListener("submit", createPost);

refreshButton.addEventListener("click", loadPosts);



loadPosts();
