document.addEventListener("DOMContentLoaded", loadPosts);

// ADD POST
function addPost() {
    let text = document.getElementById("postText").value;
    let imgFile = document.getElementById("imgUpload").files[0];

    if (text.trim() === "" && !imgFile) {
        alert("Write a post or upload an image!");
        return;
    }

    let post = {
        text: text,
        img: "",
        time: new Date().toLocaleString(),
        likes: { heart: 0, laugh: 0, like: 0, wow: 0 }
    };

    if (imgFile) {
        let reader = new FileReader();
        reader.onload = function () {
            post.img = reader.result;
            savePost(post);
        };
        reader.readAsDataURL(imgFile);
    } else {
        savePost(post);
    }

    document.getElementById("postText").value = "";
    document.getElementById("imgUpload").value = "";
}

// SAVE POST
function savePost(post) {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    posts.unshift(post);
    localStorage.setItem("posts", JSON.stringify(posts));
    loadPosts();
}

// LOAD ALL POSTS
function loadPosts() {
    let feed = document.getElementById("feed");
    feed.innerHTML = "";

    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    posts.forEach((p, index) => {
        let card = document.createElement("div");
        card.className = "post-card";

        card.innerHTML = `
            <p>${p.text}</p>
            ${p.img ? `<img src="${p.img}" class="post-img">` : ""}
            <div class="reactions">
                <span onclick="react(${index}, 'heart')">❤️ ${p.likes.heart}</span>
                <span onclick="react(${index}, 'laugh')">😂 ${p.likes.laugh}</span>
                <span onclick="react(${index}, 'like')">👍 ${p.likes.like}</span>
                <span onclick="react(${index}, 'wow')">😮 ${p.likes.wow}</span>
            </div>

            <button class="delete-btn" onclick="deletePost(${index})">🗑 Delete</button>

            <small>${p.time}</small>
        `;

        feed.appendChild(card);
    });
}

// REACT
function react(index, type) {
    let posts = JSON.parse(localStorage.getItem("posts"));
    posts[index].likes[type]++;
    localStorage.setItem("posts", JSON.stringify(posts));
    loadPosts();
}

// DELETE POST
function deletePost(index) {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    posts.splice(index, 1);
    localStorage.setItem("posts", JSON.stringify(posts));
    loadPosts();
}

// RESET ALL POSTS
function resetFeed() {
    if (confirm("Are you sure? This will delete ALL posts!")) {
        localStorage.removeItem("posts");
        loadPosts();
    }
}

// DARK MODE
document.getElementById("darkToggle").onclick = () => {
    document.body.classList.toggle("dark");
};