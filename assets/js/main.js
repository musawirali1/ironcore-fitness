/* IronCore Fitness - site interactions */
(function () {
  "use strict";

  // Change these two values to your own details
  const CONFIG = {
    whatsapp: "923000000000",
    email: "hello@ironcorefitness.example"
  };

  const PLANS = {
    basic: "Basic Membership - PKR 3,500/month",
    standard: "Standard Membership - PKR 5,500/month",
    premium: "Premium Membership - PKR 8,500/month"
  };

  /* ---------- Mobile menu ---------- */
  const menuButton = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav");

  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "Close" : "Menu";
  }

  menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); });

  /* ---------- Plan selection (membership page) ---------- */
  const choice = document.getElementById("plan-choice");
  if (choice) {
    const cards = document.querySelectorAll(".plan");
    const selectPlan = (key) => {
      cards.forEach((card) => {
        const active = card.dataset.plan === key;
        card.classList.toggle("selected", active);
        const button = card.querySelector("[data-select]");
        button.textContent = active ? "Selected" : "Select " + button.dataset.name;
        button.setAttribute("aria-pressed", String(active));
      });
      document.getElementById("choice-text").textContent = PLANS[key];
      document.getElementById("choice-link").href = "contact.html?plan=" + key + "#enquiry";
    };
    document.querySelectorAll("[data-select]").forEach((button) => {
      button.addEventListener("click", () => selectPlan(button.dataset.select));
    });
    selectPlan("standard");
  }

  /* ---------- Pre-fill the enquiry form from the link ---------- */
  const params = new URLSearchParams(window.location.search);
  ["plan", "program", "trainer"].forEach((name) => {
    const field = document.querySelector('#enquiry-form [name="' + name + '"]');
    const wanted = params.get(name);
    if (field && wanted && [...field.options].some((o) => o.value === wanted)) {
      field.value = wanted;
    }
  });

  /* ---------- Form validation ---------- */
  const RULES = {
    name: (v) => v.length >= 2 || "Enter your name.",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "Enter a valid email, like name@example.com.",
    phone: (v) => /^\+?[\d\s-]{10,16}$/.test(v) || "Enter a phone number with at least 10 digits.",
    message: (v) => v.length >= 10 || "Write at least 10 characters."
  };

  function checkField(field) {
    const rule = RULES[field.name];
    if (!rule) return true;
    const result = rule(field.value.trim());
    const valid = result === true;
    field.setAttribute("aria-invalid", String(!valid));
    document.getElementById(field.id + "-error").textContent = valid ? "" : result;
    return valid;
  }

  function handleForm(formId, buildUrl, doneText, linkText) {
    const form = document.getElementById(formId);
    if (!form) return;
    const fields = [...form.elements].filter((el) => RULES[el.name]);

    fields.forEach((field) => {
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") checkField(field);
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const invalid = fields.filter((field) => !checkField(field));
      const status = form.querySelector(".status");
      if (invalid.length) {
        status.textContent = "";
        invalid[0].focus();
        return;
      }
      const url = buildUrl(Object.fromEntries(new FormData(form)));
      status.textContent = doneText + " ";
      const link = document.createElement("a");
      link.href = url;
      link.textContent = linkText;
      link.target = "_blank";
      link.rel = "noopener";
      status.appendChild(link);
      link.click();
    });
  }

  handleForm("enquiry-form", (data) => {
    const text = [
      "Hello IronCore Fitness, I have a membership enquiry.",
      "Name: " + data.name.trim(),
      "Phone: " + data.phone.trim(),
      "Plan: " + (PLANS[data.plan] || "Not sure yet"),
      "Program: " + (data.program || "Not sure yet"),
      "Trainer: " + (data.trainer || "No preference")
    ].join("\n");
    return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text);
  }, "Press send in WhatsApp to finish.", "Open WhatsApp");

  handleForm("contact-form", (data) => {
    const body = data.message.trim() + "\n\n" + data.name.trim() + "\n" + data.phone.trim() + "\n" + data.email.trim();
    return "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Website message from " + data.name.trim()) +
      "&body=" + encodeURIComponent(body);
  }, "Press send in your email app to finish.", "Open email");

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
