

const postBtn = document.getElementById("postBtn");
const postInput = document.getElementById("postInput");
const postsContainer = document.getElementById("postsContainer");
const leaderboardList = document.getElementById("leaderboardList");

const users = [
  { name: "Rohan Patel", score: 120 },
  { name: "Ananya Gupta", score: 105 },
  { name: "Karan Verma", score: 90 },
  { name: "Gauri Sharma", score: 80 },
];

// Load leaderboard
users.sort((a, b) => b.score - a.score);
users.forEach((u, i) => {
  const li = document.createElement("li");
  li.innerHTML = `<strong>${i + 1}. ${u.name}</strong> <span>${u.score} pts</span>`;
  leaderboardList.appendChild(li);
});

// Load sample posts
const samplePosts = [
  { name: "Ananya Gupta", text: "We organized a clean-up drive in Noida today 🌿" },
  { name: "Rohan Patel", text: "AQI dropped to 60 after rains! Feeling fresh 🌧️" },
];
samplePosts.forEach(p => addPost(p.name, p.text));

// Create post
postBtn.addEventListener("click", () => {
  const text = postInput.value.trim();
  if (!text) return alert("Please write something before posting!");
  addPost("Gauri Sharma", text);
  postInput.value = "";
});

// Add post to DOM
function addPost(name, content) {
  const div = document.createElement("div");
  div.classList.add("post-card");
  div.innerHTML = `
    <div class="post-header">
      <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png">
      <strong>${name}</strong>
    </div>
    <div class="post-content">${content}</div>
    <button class="like-btn">❤️ Like</button>
  `;
  postsContainer.prepend(div);

  const likeBtn = div.querySelector(".like-btn");
  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("liked");
    likeBtn.textContent = likeBtn.classList.contains("liked") ? "💖 Liked" : "❤️ Like";
  });
}
