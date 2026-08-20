const CONTACT_KEY = "gokulavanan-contact";

const defaultContact = {
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  github: "",
  message: "",
};

/*
  Add projects later by putting objects in this array.
  Example:
  {
    title: "Project name",
    description: "What it does and the stack you used.",
    liveUrl: "https://...",
    repoUrl: "https://github.com/..."
  }
*/
const projects = [];

function $(id) {
  return document.getElementById(id);
}

function loadContact() {
  try {
    const saved = localStorage.getItem(CONTACT_KEY);
    return saved ? { ...defaultContact, ...JSON.parse(saved) } : { ...defaultContact };
  } catch {
    return { ...defaultContact };
  }
}

function saveContact(data) {
  localStorage.setItem(CONTACT_KEY, JSON.stringify(data));
}

function displayValue(value, href) {
  if (!value) {
    return '<p class="placeholder">Not added yet — click Edit to fill this in.</p>';
  }
  if (href) {
    return `<a href="${href}" target="_blank" rel="noopener noreferrer">${value}</a>`;
  }
  return `<p>${value}</p>`;
}

function renderContact(data) {
  $("contactView").innerHTML = `
    <div class="contact-item">
      <span>Email</span>
      ${displayValue(data.email, data.email ? `mailto:${data.email}` : "")}
    </div>
    <div class="contact-item">
      <span>Phone</span>
      ${displayValue(data.phone, data.phone ? `tel:${data.phone}` : "")}
    </div>
    <div class="contact-item">
      <span>Location</span>
      ${displayValue(data.location)}
    </div>
    <div class="contact-item">
      <span>LinkedIn</span>
      ${displayValue(data.linkedin, data.linkedin)}
    </div>
    <div class="contact-item">
      <span>GitHub</span>
      ${displayValue(data.github, data.linkedin)}
    </div>
    <div class="contact-item">
      <span>Note</span>
      ${displayValue(data.message)}
    </div>
  `;
}

function fillForm(data) {
  $("email").value = data.email;
  $("phone").value = data.phone;
  $("location").value = data.location;
  $("linkedin").value = data.linkedin;
  $("github").value = data.github;
  $("message").value = data.message;
}

function setEditing(isEditing) {
  $("contactForm").classList.toggle("hidden", !isEditing);
  $("contactView").classList.toggle("hidden", isEditing);
  $("editContactBtn").textContent = isEditing ? "Editing…" : "Edit";
  $("editContactBtn").disabled = isEditing;
}

function renderProjects() {
  const grid = $("projectGrid");

  if (!projects.length) {
    grid.innerHTML = `
      <article class="project-card empty">
        <div>
          <h3>Projects coming soon</h3>
          <p>This space is ready for the work you will add later.</p>
        </div>
      </article>
      <article class="project-card empty">
        <div>
          <h3>Upload when ready</h3>
          <p>Open js/script.js and add items to the projects array.</p>
        </div>
      </article>
    `;
    return;
  }

  grid.innerHTML = projects
    .map(
      (project) => `
      <article class="project-card">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-links">
          ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">Live</a>` : ""}
          ${project.repoUrl ? `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">Code</a>` : ""}
        </div>
      </article>
    `
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  $("year").textContent = new Date().getFullYear();
  renderProjects();

  let contact = loadContact();
  renderContact(contact);
  fillForm(contact);

  const nav = $("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  $("navToggle").addEventListener("click", () => {
    const links = $("navLinks");
    const open = links.classList.toggle("open");
    $("navToggle").setAttribute("aria-expanded", String(open));
  });

  $("navLinks").addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      $("navLinks").classList.remove("open");
      $("navToggle").setAttribute("aria-expanded", "false");
    }
  });

  $("editContactBtn").addEventListener("click", () => {
    fillForm(loadContact());
    $("formStatus").textContent = "";
    setEditing(true);
  });

  $("cancelEditBtn").addEventListener("click", () => {
    fillForm(loadContact());
    $("formStatus").textContent = "";
    setEditing(false);
  });

  $("contactForm").addEventListener("submit", (event) => {
    event.preventDefault();
    contact = {
      email: $("email").value.trim(),
      phone: $("phone").value.trim(),
      location: $("location").value.trim(),
      linkedin: $("linkedin").value.trim(),
      github: $("github").value.trim(),
      message: $("message").value.trim(),
    };
    saveContact(contact);
    renderContact(contact);
    setEditing(false);
    $("formStatus").textContent = "Saved on this device.";
  });
});
