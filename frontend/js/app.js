const API = "/api";

// SERVICES WITH SEARCH
const servicesDiv = document.getElementById("services");
const searchInput = document.getElementById("search");

if (servicesDiv) {
  fetch(API + "/services")
    .then(res => res.json())
    .then(data => {
      renderServices(data.data);

      if (searchInput) {
        searchInput.addEventListener("input", () => {
          const filtered = data.data.filter(s =>
            s.title.toLowerCase().includes(searchInput.value.toLowerCase())
          );
          renderServices(filtered);
        });
      }
    });
}

function renderServices(services) {
  servicesDiv.innerHTML = services.map(s => `
    <div class="card">
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <button onclick="alert('Applied for ${s.title}')">Apply</button>
    </div>
  `).join("");
}

// ABOUT EXTRA
const aboutDiv = document.getElementById("about");
if (aboutDiv) {
  fetch(API + "/about")
    .then(res => res.json())
    .then(data => {
      aboutDiv.innerHTML = `
        <div class="grid">
          <div class="card"><h3>🎯 Mission</h3><p>Empower students digitally</p></div>
          <div class="card"><h3>🚀 Vision</h3><p>Smart campus ecosystem</p></div>
          <div class="card"><h3>💡 About</h3><p>${data.data.text}</p></div>
        </div>
      `;
    });
}

// CONTACT
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      name: name.value,
      email: email.value,
      message: message.value
    };

    await fetch(API + "/messages", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(data)
    });

    alert("Message Sent Successfully!");
    form.reset();
  });
}

// ADMIN TABLE + DELETE
const msgDiv = document.getElementById("messages");
if (msgDiv) {
  fetch(API + "/messages")
    .then(res => res.json())
    .then(data => {
      document.getElementById("count").innerText = data.data.length;

      msgDiv.innerHTML = data.data.map((m, i) => `
        <div class="card">
          <h3>${m.name}</h3>
          <p>${m.email}</p>
          <p>${m.message}</p>
          <small>${m.createdAt}</small>
          <button onclick="deleteMsg(${i})">Delete</button>
        </div>
      `).join("");
    });
}

function deleteMsg(index) {
  alert("Delete feature (backend extension required)");
}