"use strict";

const c = window.RESTAURANT || {};
const $ = (id) => document.getElementById(id);
const text = (value) => typeof value === "string" ? value.trim() : "";
const card = (title, body, meta) => {
  const element = document.createElement("article");
  element.className = "card";
  const add = (tag, value) => {
    const child = document.createElement(tag);
    child.textContent = value;
    element.append(child);
  };
  if (meta) add("small", meta);
  add("h3", title);
  add("p", body);
  return element;
};

const menu = c.confirmed?.menu === true && Array.isArray(c.menu)
  ? c.menu.filter((item) => item && text(item.name) && text(item.category))
  : [];
if (menu.length) {
  $("menuTools").hidden = false;
  $("menuNote").textContent = "Contact the restaurant to confirm availability.";
  let category = "All";
  const render = () => {
    const query = $("search").value.trim().toLowerCase();
    const rows = menu.filter((item) => (category === "All" || item.category === category) &&
      [item.name, item.description, item.category].join(" ").toLowerCase().includes(query));
    $("dishes").replaceChildren(...rows.map((item) => {
      const price = Number.isFinite(item.price) && item.price >= 0 ? "₹" + item.price : "Ask for current price";
      return card(item.name, [text(item.description), price].filter(Boolean).join(" • "), item.category);
    }));
    if (!rows.length) {
      const empty = document.createElement("p");
      empty.textContent = "No matching dishes.";
      $("dishes").append(empty);
    }
    for (const button of $("filters").children) {
      button.setAttribute("aria-pressed", String(button.textContent === category));
    }
  };
  for (const name of new Set(["All", ...menu.map((item) => item.category)])) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = name;
    button.addEventListener("click", () => { category = name; render(); });
    $("filters").append(button);
  }
  $("search").addEventListener("input", render);
  render();
}

const showLink = (id, url) => {
  $(id).href = url;
  $(id).hidden = false;
};
for (const [key, label] of [["address", "Address"], ["hours", "Opening hours"], ["phone", "Phone"]]) {
  if (c.confirmed?.[key] === true && text(c[key])) $("details").append(card(label, text(c[key])));
}
const phone = text(c.phone).replace(/[ ()-]/g, "");
if (c.confirmed?.phone === true && /^\+[1-9]\d{7,14}$/.test(phone)) showLink("call", "tel:" + phone);
const whatsapp = text(c.whatsapp);
if (c.confirmed?.whatsapp === true && /^[1-9]\d{7,14}$/.test(whatsapp)) {
  showLink("whatsapp", "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent("Hello, could you share your current menu and opening hours?"));
}
if (c.confirmed?.maps === true && text(c.mapsUrl)) {
  try {
    const url = new URL(c.mapsUrl);
    const mapsHost = (url.hostname === "google.com" || url.hostname === "www.google.com" ||
      url.hostname === "maps.google.com") && /^\/maps(?:\/|$)/.test(url.pathname);
    if (url.protocol === "https:" && !url.username && !url.password && !url.port &&
        (mapsHost || url.hostname === "maps.app.goo.gl")) showLink("maps", url.href);
  } catch { /* Invalid links stay hidden. */ }
}
$("visitNote").hidden = Boolean($("details").children.length || ["call", "whatsapp", "maps"].some((id) => !$(id).hidden));
$("toggle").addEventListener("click", () => {
  $("toggle").setAttribute("aria-expanded", String($("nav").classList.toggle("open")));
});
$("nav").addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    $("nav").classList.remove("open");
    $("toggle").setAttribute("aria-expanded", "false");
  }
});
