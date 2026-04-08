document.addEventListener("DOMContentLoaded", () => {

const API = "/api";

// ABOUT
if (document.getElementById("about")) {
  fetch(API + "/about")
    .then(res => res.json())
    .then(data => {
      document.getElementById("about").innerHTML =
        `<div class="card">${data.data.text}</div>`;
    });
}

// SERVICES
if (document.getElementById("services")) {
  fetch(API + "/services")
    .then(res => res.json())
    .then(data => {
      document.getElementById("services").innerHTML =
        data.data.map(s => `
          <div class="card">
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
          </div>
        `).join("");
    });
}

// ADMIN
if (document.getElementById("messages")) {
  fetch(API + "/messages")
    .then(res => res.json())
    .then(data => {
      document.getElementById("count").innerText = data.data.length;
      document.getElementById("messages").innerHTML =
        data.data.map(m => `
          <div class="card">
            <h3>${m.name}</h3>
            <p>${m.email}</p>
            <p>${m.message}</p>
          </div>
        `).join("");
    });
}

// CONTACT
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    await fetch(API + "/messages", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({
        name: name.value,
        email: email.value,
        message: message.value
      })
    });

    alert("Message sent!");
    form.reset();
  });
}

});