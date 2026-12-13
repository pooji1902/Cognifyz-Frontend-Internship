
function getPosts() {

    const postsDiv = document.getElementById("posts");

    postsDiv.innerHTML = "<p>Loading posts...</p>";

    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")

    .then(response => response.json())

    .then(data => {

        postsDiv.innerHTML = "";

        data.forEach(post => {

            const postElement = document.createElement("div");

            postElement.className = "post";

            postElement.innerHTML = `
                <h2>${post.title}</h2>
                <p>${post.body}</p>
                <small>Post ID: ${post.id}</small>
            `;

            postsDiv.appendChild(postElement);

        });

    })

    .catch(error => {

        postsDiv.innerHTML =
        "<p>Unable to load posts. Please check your internet connection.</p>";

        console.log(error);

    });

}
