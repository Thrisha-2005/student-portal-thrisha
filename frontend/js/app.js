const API = "/api";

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

    const res = await fetch(API + "/messages", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(data)
    });

    const result = await res.json();
    alert(result.message);
    form.reset();
  });
}

// ADMIN
const msgBox = document.getElementById("messages");
if (msgBox) {
  fetch(API + "/messages")
    .then(res => res.json())
    .then(data => {
      msgBox.innerHTML = data.data.map(m => `
        <div class="card">
          <h3>${m.name}</h3>
          <p>${m.email}</p>
          <p>${m.message}</p>
        </div>
      `).join("");
    });
}

// SERVICES
const serviceBox = document.getElementById("services");
if (serviceBox) {
  fetch(API + "/services")
    .then(res => res.json())
    .then(data => {
      serviceBox.innerHTML = data.data.map(s => `
        <div class="card">
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
        </div>
      `).join("");
    });
}

// ABOUT
const about = document.getElementById("about");
if (about) {
  fetch(API + "/about")
    .then(res => res.json())
    .then(data => {
      about.innerHTML = `<div class="card">${data.data.text}</div>`;
    });
}
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}