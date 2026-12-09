import { api, DEMO, beginView } from "./api.js";
import {
  esc,
  today,
  formatDate,
  imageSource,
  options,
  field,
  selectField,
  textField,
  validateFiles,
  validate,
  bindForm,
} from "./ui.js";
const icon = (n) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${{ search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>', arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>', pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>', shield: '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z"/><path d="m8 12 3 3 5-6"/>', heart: '<path d="M20.5 5.5a5 5 0 0 0-7 0L12 7l-1.5-1.5a5 5 0 0 0-7 7L12 21l8.5-8.5a5 5 0 0 0 0-7Z"/>', check: '<path d="m5 12 4 4L19 6"/>', box: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 5v10l9 5 9-5V8M12 13v10"/>', menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', phone: '<path d="M5 3h4l2 5-3 2c2 3 3 4 6 6l2-3 5 2v4c0 2-2 3-4 2C8 18 3 13 3 6c0-2 1-3 2-3Z"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>', settings: '<path d="m9 3-.6 2.2-2 .9-2-.6-1.8 3.1 1.5 1.7-.1 2.3-1.5 1.7L4.8 18l2-.6 2 .9L9.4 21H13l.6-2.2 2-.9 2 .6 1.8-3.1-1.5-1.7.1-2.3 1.5-1.7L17.2 6l-2 .6-2-.9L12.6 3Z"/><circle cx="10.8" cy="12" r="3"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/>' }[n] || '<circle cx="12" cy="12" r="8"/>'}</svg>`;
const brand = `<a class="brand" href="#home" aria-label="PUP SPOT home"><img src="assets/spot-mark.svg?v=2" alt="" width="48" height="48"><span><b>PUP SPOT</b><small>LOST &amp; FOUND</small></span></a>`;
document.querySelector("#header").innerHTML =
  `<div class="container header-inner">${brand}<nav class="nav-links" id="navigation" aria-label="Main navigation"><a href="#catalog" class="active">Found items</a><a href="#how">How it works</a><a href="#saved">Saved finds</a></nav><div class="header-actions"><a class="btn ghost" href="#login">Sign in</a><a class="btn" href="#report">Report an item ${icon("arrow")}</a><button type="button" class="icon-btn theme-toggle" data-theme-toggle aria-label="Switch to dark mode" aria-pressed="false"></button><button class="icon-btn mobile-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="navigation">${icon("menu")}</button></div></div>`;
document.querySelector("#footer").innerHTML =
  `<div class="container footer-inner">${brand}<p>A little community. A lot of happy reunions.</p><div class="footer-links"><a href="#how">How it works</a><a href="#staff-login">Campus desk ${icon("arrow")}</a></div></div>`;
function landing() {
  document.querySelector("#main").innerHTML =
    `<section class="hero"><div class="container hero-grid"><div class="hero-copy fade-in"><div class="campus-note"><i></i> A helping hand for the PUP community</div><h1>Good things find <br>their way back.</h1><p>Your everyday essentials. Your favorite little things. Let’s get them back where they belong.</p><div class="actions"><a class="btn" href="#catalog">Find your belongings ${icon("search")}</a><a class="btn secondary" href="#report">Report a lost item</a></div><div class="hero-footnote">${icon("shield")} Campus verified. Community powered.</div></div><div class="hero-board fade-in" aria-label="Campus recovery scene"></div></div></section><div class="trust-band"><div class="container trust-items"><span>${icon("shield")} Verified campus community</span><span>${icon("box")} Safe at the lost & found desk</span><span>${icon("user")} Ownership checked before pickup</span></div></div><section class="section" id="catalog-preview"><div class="container"><div class="section-title"><div><h2>Looking for something?</h2><p>It might already be waiting for you.</p></div><a class="text-link" href="#catalog">Explore all finds ${icon("arrow")}</a></div><div class="filters"><label class="search">${icon("search")}<input id="home-search" type="search" aria-label="Search found items" placeholder="Try ‘bottle’, ‘wallet’, or a place on campus"></label><a class="btn secondary" href="#catalog">Browse the catalog ${icon("arrow")}</a></div><div class="chips"><a class="chip active" href="#catalog">All finds</a><a class="chip" href="#catalog?category=2">Wallets</a><a class="chip" href="#catalog?category=4">Keys</a><a class="chip" href="#catalog?category=3">Electronics</a><a class="chip" href="#catalog?category=5">Bags</a><a class="chip" href="#catalog?category=6">School essentials</a></div><div class="item-grid"></div><div class="cta-band"><div><h2>Haven’t spotted it yet?</h2><p>Tell us what’s missing. We’ll help you look for a match.</p></div><a class="btn light" href="#report">Report a lost item ${icon("arrow")}</a></div></div></section><section class="section how-section" id="how-section"><div class="container"><div class="section-title"><div><h2>A simpler way back.</h2><p>From that “where did I leave it?” to “found it.”</p></div></div><div class="steps"><div><div class="step-icon">${icon("search")}</div><h3>Look around, online.</h3><p>Browse the campus finds. A familiar detail might be all it takes.</p></div><div><div class="step-icon">${icon("shield")}</div><h3>Show us it’s yours.</h3><p>Share the details only you would know. We’ll review your ownership claim.</p></div><div><div class="step-icon">${icon("box")}</div><h3>Pick up. Carry on.</h3><p>Once approved, bring your student ID and claim reference to the campus desk.</p></div></div></div></section>`;
}
const $ = (selector, root = document) => root.querySelector(selector);
const main = $("#main");
let student = null,
  admin = null,
  items = [],
  categories = [],
  locations = [],
  routeVersion = 0,
  revealObserver;
let disposeHeroMotion = () => {};
let reportDraft = {},
  reportFiles = [],
  reportStep = 1;
let toastTimer;
let unreadCount = null;
let notificationOwner = null;
let notificationRevision = 0;
let notificationRequest = null;
let notificationTimer = null;
function paintNotificationCount() {
  const link = document.querySelector("[data-notification-link]");
  if (!link) return;
  const count = unreadCount || 0;
  link.setAttribute(
    "aria-label",
    count ? `Notifications, ${count} unread` : "Notifications",
  );
  const badge = link.querySelector(".notification-count");
  badge.hidden = count === 0;
  badge.textContent = count > 99 ? "99+" : String(count);
}
function setNotificationCount(count) {
  if (!Number.isSafeInteger(count) || count < 0) return;
  unreadCount = count;
  notificationRevision++;
  paintNotificationCount();
}
async function refreshNotificationCount() {
  if (
    !student ||
    document.hidden ||
    !document.querySelector("[data-notification-link]") ||
    notificationRequest
  )
    return;
  const request = { owner: student.user_id, revision: notificationRevision };
  notificationRequest = request;
  let stale = false;
  try {
    const result = await api("public/notifications/unread-count");
    if (
      notificationRequest === request &&
      student?.user_id === request.owner &&
      notificationRevision === request.revision
    )
      setNotificationCount(result.unread);
  } catch (error) {
    // A background failure must not replace page content or claim the count is zero.
    stale = error.status === 499;
  } finally {
    if (notificationRequest === request) notificationRequest = null;
  }
  if (stale && student?.user_id === request.owner)
    void refreshNotificationCount();
}
function syncNotificationCount() {
  const owner = document.querySelector("[data-notification-link]")
    ? student?.user_id
    : null;
  if (owner !== notificationOwner) {
    notificationOwner = owner;
    unreadCount = null;
    notificationRevision++;
    notificationRequest = null;
  }
  paintNotificationCount();
  if (!owner) {
    clearInterval(notificationTimer);
    notificationTimer = null;
    return;
  }
  notificationTimer ||= setInterval(refreshNotificationCount, 30000);
  void refreshNotificationCount();
}
window.addEventListener("focus", () => void refreshNotificationCount());
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) void refreshNotificationCount();
});
const go = (route) => {
  location.hash = route;
};
function toast(text) {
  clearTimeout(toastTimer);
  $("#toast").textContent = text;
  $("#toast").classList.add("show");
  toastTimer = setTimeout(() => $("#toast").classList.remove("show"), 3500);
}
const badge = (status) =>
  `<span class="badge ${esc(status)}">${esc({ unclaimed: "Awaiting owner", pending: "Under review", approved: "Approved for pickup", rejected: "Not approved", active: "Active", cancelled: "Cancelled", claimed: "Reunited", archived: "Archived", read: "Read", unread: "New" }[status] || status)}</span>`;
const registrationBadge = (status) =>
  `<span class="badge ${esc(status)}">${esc({ pending: "Pending review", approved: "Approved", rejected: "Rejected" }[status] || status)}</span>`;
const empty = (title, copy, action = "") =>
  `<div class="empty-state">${icon("search")}<h3>${esc(title)}</h3><p>${esc(copy)}</p>${action}</div>`;
const statusMessage =
  '<div class="form-status" role="status" aria-live="polite"></div>';
const submit = (label = "Save changes") =>
  `<button class="btn" type="submit">${label} ${icon("arrow")}</button>`;
const routeParts = () => {
  const hash = location.hash.slice(1) || "home";
  const [path, query = ""] = hash.split("?");
  return { path, params: new URLSearchParams(query) };
};
function activeRoute(url) {
  const path = routeParts()
    .path.replace(/^report(?=\/|$)/, "reports")
    .replace(/^claim(?=\/|$)/, "claims")
    .replace(/^staff\/item(?=\/|$)/, "staff/inventory")
    .replace(
      /^item(?=\/|$)/,
      routeParts().params.get("from")?.startsWith("saved")
        ? "saved"
        : "catalog",
    );
  return path === url || (url !== "staff" && path.startsWith(url + "/"));
}
function header() {
  const isStaff = routeParts().path.startsWith("staff") && admin;
  $("#header").innerHTML =
    `<div class="container header-inner">${brand}<nav class="nav-links" id="navigation" aria-label="Main navigation">${isStaff ? '<a href="#staff">Campus desk</a><a href="#staff/registrations">Registration review</a>' : '<a href="#catalog">Found items</a><a href="#how">How it works</a><a href="#saved">Saved finds</a>'}</nav><div class="header-actions">${isStaff ? `<span class="account-label">${esc(admin.name)}</span><button class="btn ghost" data-signout="admin">Sign out</button>` : student ? `<a class="icon-btn notification-link" href="#notifications" data-notification-link aria-label="Notifications">${icon("clock")}<span class="notification-count" aria-hidden="true" hidden></span></a><a class="btn ghost" href="#profile">${esc(student.full_name.split(" ")[0])}</a><a class="btn" href="#report">Report an item ${icon("arrow")}</a>` : '<a class="btn ghost" href="#login">Sign in</a><a class="btn" href="#report">Report an item ' + icon("arrow") + "</a>"}<button type="button" class="icon-btn theme-toggle" data-theme-toggle aria-label="Switch to dark mode" aria-pressed="false"></button><button class="icon-btn mobile-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="navigation">${icon("menu")}</button></div></div>`;
  syncNotificationCount();
  $(".mobile-toggle").onclick = (e) => {
    const button = e.currentTarget;
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    $("#navigation").classList.toggle("open", open);
  };
  const mobileLinks = document.createElement("div");
  mobileLinks.className = "mobile-account";
  mobileLinks.innerHTML = isStaff
    ? `${admin.role !== "ac_reviewer" ? '<a href="#staff/students">Student accounts</a>' : ""}${admin.role === "super_admin" ? '<a href="#staff/accounts">Admin accounts</a><a href="#staff/settings">Settings</a>' : ""}<button class="btn ghost" data-signout="admin">Sign out of campus desk</button>`
    : student
      ? '<a href="#profile">My profile</a><a href="#reports">My lost reports</a><a href="#claims">My claims</a>'
      : '<a href="#login">Sign in</a><a href="#register">Create an account</a>';
  $("#navigation").append(mobileLinks);
  document.dispatchEvent(new Event("pup:theme-controls"));
  document.querySelectorAll("#navigation a").forEach((a) => {
    const active = activeRoute(a.hash.slice(1));
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page");
  });
  document.querySelectorAll("[data-signout]").forEach(
    (button) =>
      (button.onclick = async () => {
        button.disabled = true;
        try {
          await api("admin/auth/logout", { method: "POST" });
          admin = null;
          go("staff-login");
          toast("Signed out of the campus desk.");
        } catch (e) {
          toast(e.message);
          button.disabled = false;
        }
      }),
  );
}
function savedIds() {
  try {
    const ids = JSON.parse(
      localStorage.getItem(
        `pup-saved-${DEMO ? "demo" : "live"}-${student?.user_id}`,
      ) || "[]",
    );
    return Array.isArray(ids) ? ids.filter(Number.isInteger) : [];
  } catch {
    return [];
  }
}
function isSaved(id) {
  return savedIds().includes(Number(id));
}
function itemImage(item) {
  const tile = [
    "bottle",
    "wallet",
    "headphones",
    "keys",
    "backpack",
    "notebook",
    "umbrella",
    "charger",
  ].indexOf(item.illustration);
  if (DEMO && tile >= 0)
    return `<div class="catalog-photo" role="img" aria-label="${esc(item.title)} — sample image" style="--tile-x:${((tile % 4) * 100) / 3}%;--tile-y:${tile < 4 ? 0 : 100}%"></div>`;
  const src = imageSource(item.images?.[0]?.url);
  return src
    ? `<img src="${src}" alt="${esc(item.title)}${DEMO ? " — demo photo" : ""}" loading="lazy" width="300" height="280">`
    : `<div class="no-image">${icon("box")}<span>No photo available</span></div>`;
}
function itemCard(item) {
  const current = location.hash.slice(1);
  const back = /^(catalog|saved)(\?|$)/.test(current)
    ? "?from=" + encodeURIComponent(current)
    : "";
  return `<article class="item-card reveal"><div class="item-visual" ${DEMO ? 'style="background:' + esc(item.color || "#eeecf1") + '"' : ""}><a href="#item/${Number(item.item_id)}${back}">${itemImage(item)}</a><button class="icon-btn ${isSaved(item.item_id) ? "selected" : ""}" data-save="${Number(item.item_id)}" aria-pressed="${isSaved(item.item_id)}" aria-label="${isSaved(item.item_id) ? "Unsave" : "Save"} ${esc(item.title)}">${icon("heart")}</button></div><div class="item-info"><span class="category-label">${esc(item.category_name || categories.find((x) => Number(x.category_id) === Number(item.category_id))?.name || "Campus find")}</span><h3><a href="#item/${Number(item.item_id)}${back}">${esc(item.title)}</a></h3><p>${icon("pin")} ${esc(item.location_found || locations.find((x) => Number(x.location_id) === Number(item.location_id))?.name || "Campus desk")}</p><div class="item-bottom"><span>${formatDate(item.date_found)}</span>${badge(item.status || "unclaimed")}</div></div></article>`;
}
function bindSaves() {
  document.querySelectorAll("[data-save]").forEach(
    (b) =>
      (b.onclick = () => {
        if (!student) {
          go("login?next=" + encodeURIComponent(location.hash.slice(1)));
          return;
        }
        const id = Number(b.dataset.save);
        let ids = savedIds();
        const exists = ids.includes(id);
        ids = exists ? ids.filter((x) => x !== id) : [...ids, id];
        try {
          localStorage.setItem(
            `pup-saved-${DEMO ? "demo" : "live"}-${student.user_id}`,
            JSON.stringify(ids),
          );
        } catch {
          toast("Could not save this find. Browser storage is unavailable.");
          return;
        }
        b.classList.toggle("selected", !exists);
        b.setAttribute("aria-pressed", String(!exists));
        b.setAttribute(
          "aria-label",
          `${exists ? "Save" : "Unsave"} ${items.find((x) => Number(x.item_id) === id)?.title || "item"}`,
        );
        toast(
          exists
            ? "Removed from saved finds."
            : "Saved. Find it again in Saved finds.",
        );
        if (routeParts().path === "saved") renderRoute();
      }),
  );
}
async function lookups(scope = "public") {
  const [c, l] = await Promise.all([
    api(scope + "/categories"),
    api(scope + "/locations"),
  ]);
  categories = Array.isArray(c) ? c : [];
  locations = Array.isArray(l) ? l : [];
}
function requireStudent(next = location.hash.slice(1) || "catalog") {
  if (student) return true;
  go("login?next=" + encodeURIComponent(next));
  return false;
}
function studentNav() {
  return `<aside class="workspace-nav"><p class="nav-caption">Your recovery space</p>${[
    ["catalog", "Found items", "search"],
    ["saved", "Saved finds", "heart"],
    ["reports", "My lost reports", "box"],
    ["claims", "My claims", "shield"],
    ["notifications", "Notifications", "clock"],
    ["profile", "My profile", "user"],
  ]
    .map(
      ([url, label, i]) =>
        `<a class="${activeRoute(url) ? "active" : ""}" ${activeRoute(url) ? 'aria-current="page"' : ""} href="#${url}">${icon(i)}${label}</a>`,
    )
    .join(
      "",
    )}<button class="nav-signout" id="student-signout">Sign out ${icon("arrow")}</button><div class="nav-help"><strong>Need a helping hand?</strong><p>Visit your campus lost & found desk with your student ID.</p></div></aside>`;
}
function workspace(content, staff = false) {
  main.innerHTML = `<div class="container workspace">${staff ? staffNav() : studentNav()}<div class="workspace-content">${content}</div></div>`;
  const navigation = $(".workspace-nav");
  const current = navigation.querySelector('[aria-current="page"]');
  if (current && navigation.scrollWidth > navigation.clientWidth) {
    navigation.scrollLeft = Math.max(
      0,
      current.offsetLeft -
        navigation.offsetLeft -
        (navigation.clientWidth - current.offsetWidth) / 2,
    );
  }
  const out = $("#student-signout");
  if (out)
    out.onclick = async () => {
      out.disabled = true;
      try {
        await api("public/auth/logout", { method: "POST" });
        student = null;
        reportDraft = {};
        reportFiles = [];
        go("home");
        toast("You’re signed out.");
      } catch (e) {
        toast(e.message);
        out.disabled = false;
      }
    };
}
function heading(title, copy, action = "") {
  return `<div class="page-heading"><div><h1>${esc(title)}</h1><p>${esc(copy)}</p></div>${action}</div>`;
}
function formPanel(title, copy, content, wide = false) {
  main.innerHTML = `<section class="auth-page container"><div class="auth-intro"><a class="text-link" href="#home">← Back to the community</a><div><span class="campus-note"><i></i> Your campus. Looking out for you.</span><h1>Less lost.<br>More found.</h1><p>The little things make a big difference. Let’s bring yours home.</p><div class="auth-illustration"><img src="assets/backpack.svg" alt="Illustrated canvas backpack" width="300" height="280"></div></div><small>PUP-SPOT · Campus lost & found</small></div><div class="auth-card ${wide ? "wide" : ""}"><h2>${esc(title)}</h2><p class="form-lede">${esc(copy)}</p>${content}</div></section>`;
}
async function loginPage(staff = false) {
  const next = routeParts().params.get("next") || "catalog";
  formPanel(
    staff ? "Campus desk sign in" : "Welcome back.",
    staff
      ? "A separate workspace for authorized campus staff."
      : "Sign in to find, report, and reclaim your belongings.",
    `${DEMO ? `<div class="notice">Demo ${staff ? "staff: <b>staff</b>, <b>reviewer</b>, or <b>superadmin</b>" : "student: <b>student@pup.edu.ph</b>"}<br>Password: <b>Demo123!</b></div>` : ""}<form id="login-form">${field(staff ? "name" : "identifier", staff ? "Staff name" : "Email or student number", "text", "", `required autocomplete="username"`)}${field("password", "Password", "password", "", 'required autocomplete="current-password"')}<div class="form-row-end">${staff ? "" : '<a class="text-link" href="#forgot">Forgot password?</a>'}</div>${statusMessage}${submit("Sign in")}
<p class="form-bottom">${staff ? 'Student? <a href="#login">Use student sign in</a>' : 'New to PUP-SPOT? <a href="#register">Create an account</a>'}</p></form>${staff ? "" : '<a class="staff-entry" href="#staff-login">Campus staff? Sign in to the campus desk</a>'}`,
  );
  const form = $("#login-form");
  bindForm(form, async (data) => {
    const result = await api(`${staff ? "admin" : "public"}/auth/login`, {
      method: "POST",
      body: Object.fromEntries(data),
    });
    if (staff) {
      admin = result.admin;
      go(admin.role === "ac_reviewer" ? "staff/registrations" : "staff");
    } else {
      student = result.user;
      go(next.startsWith("staff") ? "catalog" : next);
    }
    toast("Welcome back.");
  });
}
async function registerPage() {
  formPanel(
    "Join your campus community.",
    "Create an account. Your campus desk will verify your student ID before you can sign in.",
    `<form id="register-form"><div class="form-grid">${field("full_name", "Full name", "text", "", 'required maxlength="150" autocomplete="name"')}${field("student_number", "Student number", "text", "", 'required maxlength="50" placeholder="2023-00001-MN-0"')}</div>${field("email", "Email address", "email", "", 'required autocomplete="email"')}${field("phone_number", "Mobile number (optional)", "tel", "", 'pattern="(09[0-9]{9}|\\+639[0-9]{9})" placeholder="09XXXXXXXXX" autocomplete="tel"')}${selectField(
      "default_contact_pref",
      "Preferred contact",
      options(
        [
          { v: "email", n: "Email" },
          { v: "sms", n: "SMS" },
        ],
        "v",
        "n",
        "email",
      ),
      "required",
    )}<div class="form-grid">${field("password", "Password", "password", "", 'required minlength="8" autocomplete="new-password"')}${field("confirm_password", "Confirm password", "password", "", 'required autocomplete="new-password"')}</div><p class="field-hint">Use at least 8 characters. SMS contact requires a mobile number.</p>${uploadField("student_id", "Student ID photo", true, false)}<p class="field-hint">Your ID is used for verification by authorized reviewers. ${DEMO ? "Demo uploads stay in this browser session; no photo is saved or sent." : ""}</p>${statusMessage}${submit("Submit for review")}<p class="form-bottom">Already registered? <a href="#login">Sign in</a></p></form>`,
    true,
  );
  bindUpload($("#register-form"));
  bindForm($("#register-form"), async (data) => {
    if (data.get("default_contact_pref") === "sms" && !data.get("phone_number"))
      throw Error("Enter a mobile number for SMS updates.");
    await api("public/auth/register", { method: "POST", body: data });
    go("registration-pending");
  });
}
function successPage(title, copy, actions, code = "") {
  main.innerHTML = `<section class="container success-page fade-in"><div class="success-mark">${icon("check")}</div><h1>${esc(title)}</h1><p>${esc(copy)}</p>${code ? `<div class="reference"><small>Your reference</small><strong>${esc(code)}</strong></div>` : ""}<div class="actions">${actions}</div></section>`;
}
function forgotPage(reset = false) {
  formPanel(
    reset ? "Set a new password." : "Let’s get you back in.",
    reset
      ? "Enter the six-digit code sent to the email address or mobile number saved on your account. Codes expire in 10 minutes."
      : "Enter the email address or student number on your account. We’ll send a reset code to the contact method saved there: your email or mobile number.",
    `<form id="reset-form">${reset ? field("token", "Reset code", "text", "", 'required pattern="[0-9]{6}" inputmode="numeric" maxlength="6" autocomplete="one-time-code"') + field("password", "New password", "password", "", 'required minlength="8" autocomplete="new-password"') + field("confirm_password", "Confirm password", "password", "", 'required autocomplete="new-password"') : field("identifier", "Email or student number", "text", "", 'required autocomplete="username"') + '<p class="field-hint">The reset code is sent to the account’s preferred contact method. Check the email address or mobile number saved on the account.</p>'}${DEMO ? '<div class="notice">This front-end demo does not send reset codes or change passwords. Use Demo123! for the sample account.</div>' : ""}${statusMessage}${submit(reset ? "Reset password" : "Request reset code")}<p class="form-bottom"><a href="#login">Back to sign in</a>${reset ? "" : ' · <a href="#reset-password">Already have a code?</a>'}</p></form>`,
  );
  bindForm($("#reset-form"), async (data) => {
    const result = await api(
      "public/auth/" + (reset ? "reset-password" : "forgot-password"),
      { method: "POST", body: Object.fromEntries(data) },
    );
    if (reset) {
      go("login");
      toast(result.message);
    } else {
      const el = $(".form-status");
      el.textContent = `${result.message} Check the email address or mobile number saved on that account; the code goes to its preferred contact method.`;
      el.classList.add("success");
    }
  });
}
async function catalogPage(saved = false) {
  if (!requireStudent()) return;
  await lookups();
  items = await api("public/items");
  if (!Array.isArray(items))
    throw Error("The catalog response could not be loaded.");
  const { params } = routeParts();
  const content =
    heading(
      saved ? "Saved finds" : "The campus recovery board",
      saved
        ? "A little shortlist of familiar things. Saved on this browser for your account."
        : "Have a look around. Something familiar might be waiting for you.",
      `<a class="btn" href="#report">Report a lost item ${icon("arrow")}</a>`,
    ) +
    `<div class="catalog-tools"><div class="filters"><label class="search">${icon("search")}<input id="search-input" type="search" aria-label="Search found items" placeholder="Search a name, detail, or place" value="${esc(params.get("q") || "")}"></label><button class="btn secondary" id="toggle-filters" aria-expanded="${!!(params.get("location") || params.get("date"))}" aria-controls="more-filters">Filters</button></div><div class="chips" id="category-chips"><button class="chip ${!params.get("category") ? "active" : ""}" data-category="">All finds</button>${categories.map((c) => `<button class="chip ${String(c.category_id) === params.get("category") ? "active" : ""}" data-category="${Number(c.category_id)}">${esc(c.name)}</button>`).join("")}</div><div id="more-filters" class="more-filters" ${params.get("location") || params.get("date") ? "" : "hidden"}>${selectField("location-filter", "Found at", options(locations, "location_id", "name", params.get("location") || "", "All campus locations"))}${field("date-filter", "Date found", "date", params.get("date") || "", 'max="' + today() + '"')}<button class="btn ghost" id="reset-filters">Reset filters</button></div><div class="results-toolbar"><div class="results-summary" id="results-summary" role="status"></div><button class="clear-filters" id="clear-filters" type="button" hidden>Clear filters</button></div></div><div class="item-grid" id="item-grid"></div>`;
  if (saved) workspace(content);
  else
    main.innerHTML = `<section class="container section">${content}</section>`;
  let category = params.get("category") || "";
  const render = () => {
    const q = $("#search-input").value.trim().toLowerCase();
    const locationId = $("#location-filter").value,
      date = $("#date-filter").value;
    const list = items.filter(
      (i) =>
        (!saved || isSaved(i.item_id)) &&
        (!category || String(i.category_id) === category) &&
        (!locationId || String(i.location_id) === locationId) &&
        (!date || String(i.date_found).slice(0, 10) === date) &&
        (!q ||
          [i.title, i.description, i.location_found].some((x) =>
            String(x || "")
              .toLowerCase()
              .includes(q),
          )),
    );
    $("#results-summary").textContent =
      `${list.length} ${list.length === 1 ? "find" : "finds"}${saved ? " saved" : ""}`;
    const applied = new URLSearchParams();
    const search = $("#search-input").value.trim();
    if (search) applied.set("q", search);
    if (category) applied.set("category", category);
    if (locationId) applied.set("location", locationId);
    if (date) applied.set("date", date);
    $("#clear-filters").hidden = !applied.size;
    const nextHash =
      (saved ? "saved" : "catalog") +
      (applied.size ? "?" + applied.toString() : "");
    history.replaceState(
      null,
      "",
      location.pathname + location.search + "#" + nextHash,
    );
    document
      .querySelectorAll("[data-category]")
      .forEach((button) =>
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.category === category),
        ),
      );
    $("#item-grid").innerHTML = list.length
      ? list.map(itemCard).join("")
      : empty(
          saved
            ? "Your shortlist starts here."
            : "No finds match those details.",
          saved
            ? "Save something familiar from the catalog to come back to it."
            : "Try a broader search or reset the filters.",
          `<a class="btn secondary" href="#${saved ? "catalog" : "report"}">${saved ? "Explore found items" : "Report a lost item"}</a>`,
        );
    bindSaves();
    motion();
  };
  $("#search-input").oninput = render;
  $("#location-filter").onchange = render;
  $("#date-filter").onchange = render;
  $("#toggle-filters").onclick = (e) => {
    const open = $("#more-filters").hidden;
    $("#more-filters").hidden = !open;
    e.currentTarget.setAttribute("aria-expanded", String(open));
  };
  $("#clear-filters").onclick = $("#reset-filters").onclick = () => {
    $("#search-input").value = "";
    $("#date-filter").value = "";
    $("#location-filter").value = "";
    category = "";
    document
      .querySelectorAll("[data-category]")
      .forEach((b) => b.classList.toggle("active", b.dataset.category === ""));
    render();
  };
  document.querySelectorAll("[data-category]").forEach(
    (b) =>
      (b.onclick = () => {
        category = b.dataset.category;
        document
          .querySelectorAll("[data-category]")
          .forEach((x) => x.classList.toggle("active", x === b));
        render();
      }),
  );
  render();
}
async function itemPage(id) {
  if (!requireStudent()) return;
  await lookups();
  items = await api("public/items");
  const item = items.find((x) => Number(x.item_id) === Number(id));
  if (!item) {
    main.innerHTML = `<section class="container section">${empty("This find is no longer available.", "It may already have been reunited with its owner.", '<a class="btn" href="#catalog">Back to found items</a>')}</section>`;
    return;
  }
  const origin = routeParts().params.get("from") || "catalog";
  const backTo = /^(catalog|saved)(\?.*)?$/.test(origin) ? origin : "catalog";
  main.innerHTML = `<section class="container section"><a class="text-link back-link" href="#${esc(backTo)}">← ${backTo.startsWith("saved") ? "Saved finds" : "All found items"}</a><div class="detail-grid"><div class="detail-media"><div id="detail-main-image" class="detail-image" ${DEMO ? 'style="background:' + esc(item.color) + '"' : ""}>${itemImage(item)}</div>${itemGallery(item)}</div><div class="detail-copy"><span class="category-label">${esc(item.category_name || "Campus find")}</span><h1>${esc(item.title)}</h1>${badge(item.status || "unclaimed")}<p class="detail-description">${esc(item.description || "Ask the campus desk for further details.")}</p><dl class="details-list"><div><dt>Found at</dt><dd>${esc(item.location_found || locations.find((x) => Number(x.location_id) === Number(item.location_id))?.name || "Campus")}</dd></div><div><dt>Date found</dt><dd>${formatDate(item.date_found)}</dd></div><div><dt>Kept safe at</dt><dd>Campus lost & found desk</dd></div></dl><div class="actions"><a class="btn" href="#claim/${Number(item.item_id)}">This looks like mine ${icon("arrow")}</a><button class="btn secondary ${isSaved(id) ? "selected" : ""}" data-save="${Number(id)}" aria-pressed="${isSaved(id)}">${icon("heart")} ${isSaved(id) ? "Saved" : "Save find"}</button></div><div class="notice">${icon("shield")} We’ll ask for a few details only the owner would know. The campus desk reviews every claim before pickup.</div></div></div></section>`;
  bindSaves();
  document.querySelectorAll("[data-photo-index]").forEach((button) => {
    button.onclick = () => {
      const index = Number(button.dataset.photoIndex);
      const photo = item.images[index];
      $("#detail-main-image").innerHTML =
        `<img src="${imageSource(photo.url)}" alt="${esc(item.title)} — photo ${index + 1}" width="600" height="600">`;
      document
        .querySelectorAll("[data-photo-index]")
        .forEach((thumb) =>
          thumb.setAttribute("aria-pressed", String(thumb === button)),
        );
      $("#photo-counter").textContent =
        `Photo ${index + 1} of ${item.images.length}`;
      bindImageErrors();
    };
  });
}
function itemGallery(item) {
  const photos = item.images || [];
  if (photos.length < 2) return "";
  return `<div class="photo-thumbnails" role="group" aria-label="Item photos">${photos.map((photo, index) => `<button type="button" class="photo-thumbnail" data-photo-index="${index}" aria-pressed="${index === 0}" aria-label="View photo ${index + 1} of ${esc(item.title)}"><img src="${imageSource(photo.url)}" alt="" width="64" height="64"></button>`).join("")}</div><p id="photo-counter" class="photo-counter" role="status">Photo 1 of ${photos.length}</p>`;
}
function uploadField(name, label, required = false, multiple = true) {
  return `<div class="field upload-field"><label for="${name}">${label}${required ? ' <span class="required-marker" aria-hidden="true">*</span>' : ""}</label><div class="upload-box">${icon("box")}<span>Choose ${multiple ? "photos" : "a photo"}</span><small>JPEG, PNG, WebP · Up to 5 MB ${multiple ? "each · Maximum 5" : ""}</small><input type="file" id="${name}" name="${name}" accept="image/jpeg,image/png,image/webp" ${multiple ? "multiple" : ""} ${required ? "required" : ""} aria-describedby="${name}-error"></div><small id="${name}-error" class="field-error"></small><div class="upload-previews" data-previews="${name}"></div></div>`;
}
let uploadUrls = [];
function bindUpload(form) {
  form.querySelectorAll("input[type=file]").forEach((input) => {
    input.onchange = () => {
      const error = validateFiles([...input.files], input.multiple ? 5 : 1);
      $(`#${input.id}-error`, form).textContent = error;
      input.setAttribute("aria-invalid", String(!!error));
      const target = $(`[data-previews="${input.name}"]`, form);
      target.innerHTML = "";
      if (error) {
        input.value = "";
        return;
      }
      [...input.files].forEach((file, index) => {
        const url = URL.createObjectURL(file);
        uploadUrls.push(url);
        const figure = document.createElement("div");
        figure.className = "upload-preview";
        figure.innerHTML = `<img src="${imageSource(url)}" alt="Selected image ${index + 1}"><span>${esc(file.name)}</span><button type="button" class="icon-btn" aria-label="Remove ${esc(file.name)}">×</button>`;
        figure.querySelector("button").onclick = () => {
          const transfer = new DataTransfer();
          [...input.files]
            .filter((_, i) => i !== index)
            .forEach((f) => transfer.items.add(f));
          input.files = transfer.files;
          input.dispatchEvent(new Event("change"));
        };
        target.append(figure);
      });
    };
  });
}
async function reportPage() {
  if (!requireStudent()) return;
  await lookups();
  const stepContent =
    reportStep === 1
      ? field(
          "title",
          "What did you lose?",
          "text",
          reportDraft.title || "",
          'required maxlength="150" placeholder="For example, a green water bottle"',
        ) +
        selectField(
          "category_id",
          "Category",
          options(categories, "category_id", "name", reportDraft.category_id),
          "required",
        ) +
        textField(
          "description",
          "The details that make it yours",
          reportDraft.description || "",
          'required maxlength="2000" placeholder="Color, brand, stickers, contents, or other useful details"',
        )
      : reportStep === 2
        ? selectField(
            "location_id",
            "Last seen at",
            options(locations, "location_id", "name", reportDraft.location_id),
            "required",
          ) +
          `<div class="form-grid">${field("date_lost", "Date last seen (optional)", "date", reportDraft.date_lost || "", 'max="' + today() + '"')}${field("time_lost", "Approximate time (optional)", "time", reportDraft.time_lost || "")}</div><div class="notice">Leave the date or time blank if you’re unsure. Dates and times use Philippine time. A more accurate location helps narrow the search.</div>`
        : `<div class="review-card"><h3>${esc(reportDraft.title)}</h3><p>${esc(reportDraft.description)}</p><small>${esc(locations.find((x) => String(x.location_id) === reportDraft.location_id)?.name || "")} · ${formatDate(reportDraft.date_lost)}</small></div>${uploadField("images", "Photos of your item (optional)")}<div class="notice">We’ll use your profile contact preference: <b>${esc(student.default_contact_pref === "sms" ? student.phone_number : student.email)}</b>. <a href="#profile">Edit profile</a></div>`;
  workspace(
    heading(
      "Let’s retrace your steps.",
      "A few details can make all the difference.",
    ) +
      `<div class="wizard-steps" aria-label="Report progress">${["Your item", "Last seen", "Review & photos"].map((x, i) => `<span class="${reportStep === i + 1 ? "current" : reportStep > i + 1 ? "complete" : ""}" ${reportStep === i + 1 ? 'aria-current="step"' : ""}><b>${reportStep > i + 1 ? "✓" : i + 1}</b>${x}</span>`).join("")}</div><div class="form-with-aside"><form id="report-form" class="panel">${stepContent}${statusMessage}<div class="form-actions"><button class="btn secondary" id="report-back" type="button">${reportStep === 1 ? "Cancel" : "Back"}</button>${submit(reportStep === 3 ? "Submit lost report" : "Continue")}</div></form><aside class="guidance"><div class="step-icon">${icon("shield")}</div><h3>The right details, safely shared.</h3><p>Include identifying details in your private report. Only your account and authorized campus staff can access it.</p><p>Photos help, but they’re optional. You can still submit a report without one.</p></aside></div>`,
  );
  const form = $("#report-form");
  if (reportStep === 3) {
    bindUpload(form);
    if (reportFiles.length) {
      const transfer = new DataTransfer();
      reportFiles.forEach((f) => transfer.items.add(f));
      form.elements.images.files = transfer.files;
      form.elements.images.dispatchEvent(new Event("change"));
    }
  }
  const keep = () => {
    for (const [key, value] of new FormData(form)) {
      if (key !== "images" && typeof value === "string")
        reportDraft[key] = value;
    }
    if (reportStep === 3) reportFiles = [...form.elements.images.files];
  };
  $("#report-back").onclick = () => {
    keep();
    if (reportStep > 1) {
      reportStep--;
      reportPage();
    } else
      confirmDialog(
        "Discard this draft?",
        "Your report has not been submitted. Discarding clears the details entered here.",
        "Discard draft",
        async () => {
          reportDraft = {};
          reportFiles = [];
          go("reports");
        },
      );
  };
  bindForm(form, async () => {
    keep();
    if (reportStep < 3) {
      reportStep++;
      await reportPage();
      main.focus({ preventScroll: true });
      return;
    }
    const payload = new FormData();
    Object.entries(reportDraft).forEach(([key, value]) =>
      payload.append(key, value),
    );
    reportFiles.forEach((file) => payload.append("images[]", file));
    const result = await api("public/lost-reports/add", {
      method: "POST",
      body: payload,
    });
    reportDraft = {};
    reportFiles = [];
    reportStep = 1;
    go("report/" + Number(result.lost_report.lost_report_id) + "?submitted=1");
  });
}
async function reportsPage(id) {
  if (!requireStudent()) return;
  await lookups();
  if (id) {
    const report = await api(`public/lost-reports/${id}`);
    const matches =
      report.status === "active"
        ? await api(`public/lost-reports/${id}/matches`)
        : [];
    const emptyMatches = empty(
      report.status === "active"
        ? "No relevant matches yet."
        : "This report is cancelled.",
      report.status === "active"
        ? "Your report stays active. Check back as new items are turned in."
        : "No further matches will be suggested for this report.",
      '<a class="btn secondary" href="#catalog">Browse found items</a>',
    );
    const matchCard = (match) => {
      const matchId = Number(match.match_id);
      return `<div class="suggested-match">${itemCard(match)}${Number.isSafeInteger(matchId) && matchId > 0 ? `<button type="button" class="btn secondary remove-match" data-remove-match="${matchId}" aria-label="Remove suggestion: ${esc(match.title)}">Remove suggestion</button>` : ""}</div>`;
    };
    workspace(
      heading(
        report.title,
        `Report ${report.report_code}`,
        `<a class="btn secondary" href="#reports">All my reports</a>`,
      ) +
        `${routeParts().params.has("submitted") ? '<div class="notice success">Your report is submitted. We’ll keep looking for your belongings.</div>' : ""}<div class="panel record-detail">${badge(report.status)}<p>${esc(report.description)}</p><dl class="details-list"><div><dt>Last seen</dt><dd>${esc(locations.find((x) => Number(x.location_id) === Number(report.location_id))?.name || "Campus")}</dd></div><div><dt>Date</dt><dd>${formatDate(report.date_lost)} ${esc(report.time_lost || "")}</dd></div></dl>${report.images?.length ? `<div class="evidence-images">${report.images.map((x) => `<img src="${imageSource(x.url)}" alt="Your report attachment" loading="lazy">`).join("")}</div>` : ""}${report.status === "active" ? `<button class="btn secondary" id="cancel-report">Cancel this report</button>` : ""}</div><h2 class="subheading" id="report-matches-heading" tabindex="-1">${report.status === "active" ? "Possible matches" : "Report closed"}</h2><p class="muted">${DEMO ? "Demo suggestions use the sample category. They do not run the matching service." : "Review each item carefully. A suggestion is not proof of ownership."}</p><div class="item-grid compact" id="report-matches">${matches.length ? matches.map(matchCard).join("") : emptyMatches}</div>`,
    );
    bindSaves();
    document.querySelectorAll("[data-remove-match]").forEach((button) => {
      button.onclick = () => {
        const matchId = Number(button.dataset.removeMatch);
        const match = matches.find((row) => Number(row.match_id) === matchId);
        if (!match) return;
        confirmDialog(
          "Remove this suggestion?",
          `Remove “${match.title}” from this report’s suggestions? The found item stays in the catalog. Matching updates may suggest it again.`,
          "Remove suggestion",
          async () => {
            await api(`public/lost-reports/${Number(id)}/matches/${matchId}`, {
              method: "DELETE",
            });
            button.closest(".suggested-match").remove();
            const grid = $("#report-matches");
            if (!grid.querySelector(".suggested-match"))
              grid.innerHTML = emptyMatches;
            modalReturnFocus =
              grid.querySelector("[data-remove-match]") ||
              $("#report-matches-heading");
            toast("Suggestion removed. Your report remains active.");
          },
          false,
        );
      };
    });
    if ($("#cancel-report"))
      $("#cancel-report").onclick = () =>
        confirmDialog(
          "Cancel this lost report?",
          `This closes “${report.title}”. It won’t delete your report history, but matching will stop.`,
          "Cancel report",
          async () => {
            await api(`public/lost-reports/${id}/cancel`, { method: "PATCH" });
            toast("Your report is cancelled.");
            await reportsPage(id);
          },
        );
    return;
  }
  const reports = await api("public/lost-reports");
  workspace(
    heading(
      "My lost reports",
      "Keep track of the search for your belongings.",
      `<a class="btn" href="#report">New lost report ${icon("arrow")}</a>`,
    ) +
      `<div class="record-list">${reports.length ? reports.map((r) => `<a class="record-row panel" href="#report/${Number(r.lost_report_id)}"><span class="record-icon">${icon("search")}</span><span class="record-main"><strong>${esc(r.title)}</strong><small>${esc(r.report_code)} · Last seen ${formatDate(r.date_lost)}</small></span>${badge(r.status)}${icon("arrow")}</a>`).join("") : empty("Nothing missing? That’s a good thing.", "If something does go missing, your reports will appear here.", '<a class="btn" href="#report">Report a lost item</a>')}</div>`,
  );
}
async function claimPage(itemId) {
  if (!requireStudent()) return;
  items = await api("public/items");
  const item = items.find((x) => Number(x.item_id) === Number(itemId));
  if (!item) throw Error("This item is no longer available to claim.");
  const questions = await api("public/claims/evidence-questions");
  workspace(
    heading(
      "A few details only you would know.",
      "Help the campus desk verify that this find belongs to you.",
      `<a class="text-link" href="#item/${Number(itemId)}">← Item details</a>`,
    ) +
      `<div class="form-with-aside"><form id="claim-form" class="panel"><div class="mini-item"><div>${itemImage(item)}</div><span><small>You’re claiming</small><strong>${esc(item.title)}</strong></span></div>${selectField(
        "question_id",
        "Ownership question",
        options(
          questions.filter((x) => Number(x.question_id) !== 6),
          "question_id",
          "label",
          4,
        ),
        "required",
      )}${textField("answer", "Your ownership details", "", 'required maxlength="2000" placeholder="Share a specific detail that is not visible in the listing."')}${uploadField("evidence_images", "Photo proof (optional)")}${statusMessage}<div class="form-actions"><a class="btn secondary" href="#item/${Number(itemId)}">Cancel</a>${submit("Send ownership claim")}</div></form><aside class="guidance"><div class="step-icon">${icon("shield")}</div><h3>We protect the little things.</h3><p>Your answer is private. Campus staff compare your evidence with the item before approving pickup.</p><p>Submit one claim per item. You can check its status under My claims.</p></aside></div>`,
  );
  const form = $("#claim-form");
  bindUpload(form);
  bindForm(form, async (data) => {
    const payload = new FormData();
    payload.append("item_id", itemId);
    payload.append(
      "evidence",
      JSON.stringify([
        {
          question_id: Number(data.get("question_id")),
          answer: data.get("answer"),
        },
      ]),
    );
    [...form.elements.evidence_images.files].forEach((f) =>
      payload.append("evidence_images[]", f),
    );
    const result = await api("public/claims/add", {
      method: "POST",
      body: payload,
    });
    go("claims/" + Number(result.claim.claim_id) + "?submitted=1");
  });
}
async function claimsPage(id) {
  if (!requireStudent()) return;
  if (id) {
    const claim = await api(`public/claims/${id}`);
    workspace(
      heading(
        claim.item_title || "Your ownership claim",
        `Claim ${claim.claim_code}`,
        `<a class="btn secondary" href="#claims">All my claims</a>`,
      ) +
        `${routeParts().params.has("submitted") ? '<div class="notice success">Your claim is submitted. The campus desk will review your evidence.</div>' : ""}<div class="panel record-detail">${badge(claim.status)}<div class="claim-timeline"><span class="complete">Claim submitted</span><span class="${claim.status !== "pending" ? "complete" : "current"}">Campus review</span><span class="${claim.status === "approved" ? "complete" : ""}">Pickup</span></div>${claim.status === "approved" ? '<div class="pickup-notice"><h3>Your find is ready to come home.</h3><p>Bring your physical student ID and the claim reference below to your campus lost & found desk. Confirm office hours with campus staff before your visit.</p></div>' : claim.status === "rejected" ? '<div class="notice">The campus desk could not verify ownership using the supplied evidence. Visit the desk if you have further supporting information.</div>' : '<p class="muted">Your evidence is under review. You’ll see updates in Notifications.</p>'}<div class="reference"><small>Claim reference</small><strong>${esc(claim.claim_code)}</strong></div><h3>Your ownership evidence</h3>${evidenceHTML(claim)}<p class="field-hint">Submitted ${formatDate(claim.created_at)}</p></div>`,
    );
    return;
  }
  const claims = await api("public/claims");
  workspace(
    heading("My claims", "From a familiar find to a happy reunion.") +
      `<div class="record-list">${claims.length ? claims.map((c) => `<a class="record-row panel" href="#claims/${Number(c.claim_id)}"><span class="record-icon">${icon("shield")}</span><span class="record-main"><strong>${esc(c.item_title || "Campus find")}</strong><small>${esc(c.claim_code)} · ${formatDate(c.created_at)}</small></span>${badge(c.status)}${icon("arrow")}</a>`).join("") : empty("Your next reunion starts with a find.", "When you submit an ownership claim, you can track it here.", '<a class="btn" href="#catalog">Browse found items</a>')}</div>`,
  );
}
function evidenceHTML(claim) {
  return (
    (claim.evidence || [])
      .map(
        (e) =>
          `<div class="evidence-answer"><strong>${esc(e.question || "Ownership evidence")}</strong><p>${esc(e.answer || "Photo proof provided.")}</p>${e.images?.length ? `<div class="evidence-images">${e.images.map((x) => `<img src="${imageSource(x.url)}" alt="Ownership evidence attachment" loading="lazy">`).join("")}</div>` : ""}</div>`,
      )
      .join("") +
      (claim.images?.length
        ? `<div class="evidence-images">${claim.images.map((x) => `<img src="${imageSource(x.url)}" alt="Claim attachment" loading="lazy">`).join("")}</div>`
        : "") || '<p class="muted">No text evidence is available.</p>'
  );
}
async function notificationsPage() {
  if (!requireStudent()) return;
  const rows = await api("public/notifications");
  setNotificationCount(rows.filter((row) => row.status === "unread").length);
  workspace(
    heading(
      "Your campus updates",
      "A little closer to finding what’s yours.",
      rows.some((x) => x.status === "unread")
        ? '<button class="btn secondary" id="read-all">Mark all as read</button>'
        : "",
    ) +
      `<div class="record-list">${rows.length ? rows.map((n) => `<article class="panel notification ${n.status === "unread" ? "unread" : ""}"><span class="record-icon">${icon("clock")}</span><div class="record-main"><p>${esc(n.description)}</p><small>${formatDate(n.created_at)}</small><div class="notification-links"><a href="#claims">My claims</a><a href="#reports">My reports</a></div></div>${n.status === "unread" ? `<button class="btn ghost" data-read="${Number(n.notification_id)}">Mark read</button>` : badge("read")}</article>`).join("") : empty("You’re all caught up.", "Updates about reports, claims, and pickup will appear here.")}</div>`,
  );
  if ($("#read-all"))
    $("#read-all").onclick = async (e) => {
      const button = e.currentTarget;
      button.disabled = true;
      try {
        await api("public/notifications/read-all", { method: "PATCH" });
        await notificationsPage();
        toast("All updates marked as read.");
      } catch (error) {
        toast(error.message);
        button.disabled = false;
      }
    };
  document.querySelectorAll("[data-read]").forEach(
    (b) =>
      (b.onclick = async () => {
        b.disabled = true;
        try {
          await api("public/notifications/read/" + Number(b.dataset.read), {
            method: "PATCH",
          });
          await notificationsPage();
        } catch (e) {
          toast(e.message);
          b.disabled = false;
        }
      }),
  );
}
async function profilePage() {
  if (!requireStudent()) return;
  student = await api("public/auth/me");
  workspace(
    heading(
      "A familiar face.",
      "Keep your contact details up to date so we can reach you.",
    ) +
      `<div class="form-with-aside"><form class="panel" id="profile-form"><div class="profile-avatar">${esc(student.full_name.slice(0, 1))}</div>${field("full_name", "Full name", "text", student.full_name, 'required maxlength="150" autocomplete="name"')}${field("student_number", "Student number", "text", student.student_number, 'required maxlength="50"')}${field("email", "Email address", "email", student.email, 'required autocomplete="email"')}${field("phone_number", "Mobile number (optional)", "tel", student.phone_number, 'pattern="(09[0-9]{9}|\\+639[0-9]{9})" autocomplete="tel"')}${selectField(
        "default_contact_pref",
        "Preferred contact",
        options(
          [
            { v: "email", n: "Email" },
            { v: "sms", n: "SMS" },
          ],
          "v",
          "n",
          student.default_contact_pref,
        ),
        "required",
      )}${statusMessage}${submit()}</form><aside class="guidance"><h3>Your space, kept private.</h3><p>Your contact details help the campus desk send updates about your reports and claims.</p><a class="text-link" href="#forgot">Need to reset your password?</a></aside></div>`,
  );
  bindForm($("#profile-form"), async (data) => {
    if (data.get("default_contact_pref") === "sms" && !data.get("phone_number"))
      throw Error("Enter a mobile number to receive SMS updates.");
    const result = await api("public/auth/profile", {
      method: "PATCH",
      body: Object.fromEntries(data),
    });
    student = result.user;
    header();
    $(".form-status").textContent = "Your profile is up to date.";
    $(".form-status").classList.add("success");
    toast("Profile saved.");
  });
}
function inventoryPayload(data, form) {
  const payload = new FormData();
  for (const [key, value] of data) {
    if (key !== "images") payload.append(key, value);
  }
  for (const file of form.elements.images?.files || [])
    payload.append("images[]", file);
  return payload;
}
function staffNav() {
  const reviewer = admin?.role === "ac_reviewer";
  return `<aside class="workspace-nav staff-nav"><p class="nav-caption">Campus desk</p>${(reviewer
    ? [["staff/registrations", "Registration review", "user"]]
    : [
        ["staff", "Overview", "box"],
        ["staff/inventory", "Found item inventory", "search"],
        ["staff/claims", "Ownership claims", "shield"],
        ["staff/registrations", "Registration review", "user"],
        ["staff/students", "Student accounts", "user"],
        ...(admin?.role === "super_admin"
          ? [
              ["staff/accounts", "Admin accounts", "user"],
              ["staff/settings", "Settings", "settings"],
            ]
          : []),
      ]
  )
    .map(
      ([url, label, i]) =>
        `<a class="${activeRoute(url) ? "active" : ""}" ${activeRoute(url) ? 'aria-current="page"' : ""} href="#${url}">${icon(i)}${label}</a>`,
    )
    .join(
      "",
    )}<div class="nav-help"><strong>${esc(admin?.name)}</strong><p>${reviewer ? "Account reviewer" : "Authorized campus staff"}<br>This workspace is separate from the student account.</p></div></aside>`;
}
async function requireStaff() {
  if (admin) return true;
  go("staff-login");
  return false;
}

const adminRoles = [
  {
    value: "admin",
    label: "Administrator",
    copy: "Manages found items and ownership claims.",
  },
  {
    value: "ac_reviewer",
    label: "Account reviewer",
    copy: "Reviews student registrations.",
  },
  {
    value: "super_admin",
    label: "Super Administrator",
    copy: "Manages staff accounts, settings and campus records.",
  },
];
const adminRoleLabel = (role) =>
  adminRoles.find((x) => x.value === role)?.label || role;
async function staffAccountsPage(id = "") {
  if (admin.role !== "super_admin") {
    workspace(
      heading(
        "Admin accounts",
        "Staff account management is restricted to Super Administrators.",
      ) +
        empty(
          "Super Administrator access required.",
          "Your current role cannot manage administrator accounts.",
          '<a class="btn secondary" href="#staff">Back to campus desk</a>',
        ),
      true,
    );
    return;
  }
  const records = await api("admin/admins");
  if (!Array.isArray(records))
    throw Error("Administrator accounts could not be loaded.");
  const own = (record) => String(record.admin_id) === String(admin.admin_id);
  const lastSuper = (record) =>
    record.role === "super_admin" &&
    records.filter((x) => x.role === "super_admin").length <= 1;
  const deleteButton = (record) =>
    `<button class="btn danger" data-delete-admin="${esc(record.admin_id)}" ${own(record) || lastSuper(record) ? 'disabled title="Your account and the last Super Administrator cannot be deleted"' : ""}>Delete account</button>`;
  const bindDelete = () => {
    main.querySelectorAll("[data-delete-admin]").forEach((button) => {
      button.onclick = () => {
        const record = records.find(
          (x) => String(x.admin_id) === button.dataset.deleteAdmin,
        );
        if (!record || own(record) || lastSuper(record)) return;
        confirmDialog(
          "Delete administrator account?",
          `Delete ${record.name} (${adminRoleLabel(record.role)})? This permanently removes the staff account.`,
          "Delete account",
          async () => {
            await api(`admin/admins/${record.admin_id}`, { method: "DELETE" });
            go("staff/accounts");
            if (!id) await renderRoute();
            toast("Administrator account deleted.");
          },
        );
      };
    });
  };
  if (id) {
    const creating = id === "new";
    const record = creating
      ? { name: "", role: "admin" }
      : records.find((x) => String(x.admin_id) === id);
    if (!record) {
      workspace(
        heading("Admin accounts", "Account details") +
          empty(
            "Account not found.",
            "This account may have been removed.",
            '<a class="btn secondary" href="#staff/accounts">Back to accounts</a>',
          ),
        true,
      );
      return;
    }
    const editing = creating || routeParts().params.get("edit") === "1";
    const back =
      '<a class="text-link" href="#staff/accounts">← All admin accounts</a>';
    if (!editing) {
      workspace(
        back +
          heading(
            record.name,
            adminRoleLabel(record.role),
            `<a class="btn" href="#staff/accounts/${esc(id)}?edit=1">Edit account ${icon("arrow")}</a>`,
          ) +
          `<section class="panel"><h2>Account details</h2><dl class="account-facts"><div><dt>Account ID</dt><dd>${esc(record.admin_id)}</dd></div><div><dt>Staff name</dt><dd>${esc(record.name)}${own(record) ? " · Your account" : ""}</dd></div><div><dt>Role</dt><dd>${esc(adminRoleLabel(record.role))}</dd></div><div><dt>Created</dt><dd>${formatDate(record.created_at)}</dd></div></dl><p class="muted">${esc(adminRoles.find((x) => x.value === record.role)?.copy || "")}</p><p class="muted">Passwords are never displayed. Use Edit account to set a replacement.</p><div class="form-actions">${deleteButton(record)}</div>${own(record) || lastSuper(record) ? '<p class="muted">Your account and the last Super Administrator are protected from deletion.</p>' : ""}</section>`,
        true,
      );
      bindDelete();
      return;
    }
    const roleLocked = !creating && (own(record) || lastSuper(record));
    workspace(
      back +
        heading(
          creating ? "Create admin account" : "Edit admin account",
          creating
            ? "Give a campus colleague the access they need."
            : `Update ${record.name}’s staff access.`,
        ) +
        `${DEMO ? '<div class="notice">Local demo: account changes use sample records. Passwords are not stored, and newly created demo accounts cannot sign in. Use the supplied demo sign-ins.</div>' : ""}<div class="form-with-aside"><form id="admin-account-form" class="panel">${field("name", "Staff name", "text", record.name, 'required autocomplete="off"')}${selectField("role", "Account role", adminRoles.map((x) => `<option value="${x.value}" ${record.role === x.value ? "selected" : ""}>${x.label}</option>`).join(""), roleLocked ? "disabled" : "required")}${roleLocked ? '<p class="muted">Your Super Administrator role and the last Super Administrator role cannot be removed.</p>' : ""}${field("password", creating ? "Password" : "New password (optional)", "password", "", `${creating ? "required" : ""} minlength="8" autocomplete="new-password"`)}<p class="muted">${creating ? "Use at least 8 characters." : "Leave the password blank to keep the current password. A replacement must have at least 8 characters."}</p>${statusMessage}<div class="form-actions"><a class="btn secondary" href="#staff/accounts${creating ? "" : "/" + esc(id)}">Cancel</a>${submit(creating ? "Create account" : "Save account")}</div></form><aside class="guidance"><h3>Choose access carefully.</h3>${adminRoles.map((x) => `<h4>${x.label}</h4><p>${x.copy}</p>`).join("")}</aside></div>`,
      true,
    );
    bindForm($("#admin-account-form"), async (data, form) => {
      const name = String(data.get("name") || "").trim();
      if (!name) throw Error("Enter a staff name.");
      const payload = {};
      if (creating || name !== record.name) payload.name = name;
      const role = roleLocked ? record.role : data.get("role");
      if (creating || role !== record.role) payload.role = role;
      const password = String(data.get("password") || "");
      if (password) payload.password = password;
      if (!Object.keys(payload).length) {
        $(".form-status", form).textContent = "No changes to save.";
        return;
      }
      const result = await api(
        creating ? "admin/admins/add" : `admin/admins/update/${id}`,
        { method: creating ? "POST" : "PATCH", body: payload },
      );
      form.elements.password.value = "";
      if (!creating && own(record)) {
        admin = { ...admin, name };
        header();
      }
      go(`staff/accounts/${result.admin?.admin_id || (creating ? "" : id)}`);
      toast(
        creating
          ? "Administrator account created."
          : "Administrator account saved.",
      );
    });
    return;
  }
  workspace(
    heading(
      "Admin accounts",
      "The people who keep the campus desk running.",
      '<a class="btn" href="#staff/accounts/new">Create account ' +
        icon("arrow") +
        "</a>",
    ) +
      `<div class="inventory-tools"><div class="filters"><label class="search">${icon("search")}<input type="search" id="admin-search" aria-label="Search admin accounts" placeholder="Search staff name or account ID"></label><select id="admin-role-filter" aria-label="Filter by admin role"><option value="">Every role</option>${adminRoles.map((x) => `<option value="${x.value}">${x.label}</option>`).join("")}</select></div><p class="results-summary" id="admin-account-count" role="status"></p></div><div id="admin-account-list" class="record-list"></div>`,
    true,
  );
  const filter = () => {
    const query = $("#admin-search").value.trim().toLowerCase();
    const role = $("#admin-role-filter").value;
    const found = records.filter(
      (x) =>
        (!role || x.role === role) &&
        `${x.name} ${x.admin_id}`.toLowerCase().includes(query),
    );
    $("#admin-account-count").textContent =
      `${found.length} ${found.length === 1 ? "account" : "accounts"}`;
    $("#admin-account-list").innerHTML = found.length
      ? found
          .map(
            (x) =>
              `<article class="panel admin-account-card"><span class="record-icon">${icon("user")}</span><div class="admin-account-summary"><h2>${esc(x.name)}</h2><p>${esc(adminRoleLabel(x.role))}${own(x) ? " · Your account" : ""}</p><small class="muted">Account #${esc(x.admin_id)} · Created ${formatDate(x.created_at)}</small></div><div class="actions"><a class="btn secondary" href="#staff/accounts/${esc(x.admin_id)}" aria-label="View ${esc(x.name)}">View</a><a class="btn" href="#staff/accounts/${esc(x.admin_id)}?edit=1" aria-label="Edit ${esc(x.name)}">Edit</a></div></article>`,
          )
          .join("")
      : empty(
          "No admin accounts found.",
          "Try a different name or role.",
          '<button class="btn secondary" id="reset-admin-search">Clear filters</button>',
        );
    const reset = $("#reset-admin-search");
    if (reset)
      reset.onclick = () => {
        $("#admin-search").value = "";
        $("#admin-role-filter").value = "";
        filter();
      };
  };
  $("#admin-search").oninput = filter;
  $("#admin-role-filter").onchange = filter;
  filter();
}

async function staffStudentsPage(id = "") {
  const records = await api("admin/users");
  if (!Array.isArray(records))
    throw Error("Student accounts could not be loaded.");

  if (id) {
    const record = await api(`admin/users/${id}`);
    const preferredContact =
      record.default_contact_pref === "sms" ? "SMS" : "Email";
    const canDelete = admin.role === "super_admin";
    workspace(
      heading(
        record.full_name,
        record.student_number,
        '<a class="text-link" href="#staff/students">← All student accounts</a>',
      ) +
        `<section class="panel record-detail"><div class="actions">${registrationBadge(record.registration_status)}${record.registration_status === "pending" ? `<a class="text-link" href="#staff/registrations/${esc(id)}">Review registration</a>` : ""}</div><dl class="account-facts"><div><dt>Student number</dt><dd>${esc(record.student_number)}</dd></div><div><dt>Account ID</dt><dd>${esc(record.user_id)}</dd></div><div><dt>Email address</dt><dd>${esc(record.email || "Not provided")}</dd></div><div><dt>Mobile number</dt><dd>${esc(record.phone_number || "Not provided")}</dd></div><div><dt>Preferred contact</dt><dd>${esc(preferredContact)}</dd></div><div><dt>Registered</dt><dd>${formatDate(record.created_at)}</dd></div></dl><h3>Student ID</h3>${record.student_id_image?.url ? `<img class="student-id" src="${imageSource(record.student_id_image.url)}" alt="Student ID for ${esc(record.full_name)}">` : `<div class="notice">${DEMO ? "The sample student has no stored ID image." : "No student ID image is on file for this account."}</div>`}${canDelete ? `<h3>Delete this student account</h3><p class="muted">The account, its lost reports, notifications, and claim history will be removed. Found items this student already claimed stay marked as claimed.</p><div class="actions"><button class="btn danger" id="delete-student">Delete account</button></div>` : '<p class="muted">Only a Super Administrator can delete student accounts.</p>'}</section>`,
      true,
    );
    if (canDelete)
      $("#delete-student").onclick = () =>
        confirmDialog(
          "Delete student account?",
          `Delete ${record.full_name} (${record.student_number})? This permanently removes the account, its lost reports, notifications, and claim history. Found items this student already claimed stay marked as claimed.`,
          "Delete account",
          async () => {
            await api(`admin/users/${id}`, { method: "DELETE" });
            go("staff/students");
            toast("Student account deleted. Claimed items remain claimed.");
          },
        );
    return;
  }

  workspace(
    heading(
      "Student accounts",
      "Every registered student account, from first sign-up to approved access.",
    ) +
      `<div class="inventory-tools"><div class="filters"><label class="search">${icon("search")}<input id="student-search" type="search" aria-label="Search student accounts" placeholder="Search a name, student number, or email"></label><select id="student-status" aria-label="Filter by registration status"><option value="">Every status</option><option value="approved">Approved</option><option value="pending">Pending review</option><option value="rejected">Rejected</option></select></div><div class="results-toolbar"><p class="results-summary" id="student-account-count" role="status"></p><button class="clear-filters" id="clear-student-filters" hidden>Clear filters</button></div></div><div id="student-account-list" class="record-list"></div>`,
    true,
  );
  const filter = () => {
    const query = $("#student-search").value.trim().toLowerCase();
    const status = $("#student-status").value;
    const found = records.filter(
      (x) =>
        (!status || x.registration_status === status) &&
        (!query ||
          [x.full_name, x.student_number, x.email, x.phone_number].some(
            (value) =>
              String(value || "")
                .toLowerCase()
                .includes(query),
          )),
    );
    $("#student-account-count").textContent =
      `${found.length} ${found.length === 1 ? "student account" : "student accounts"}`;
    $("#student-account-list").innerHTML = found.length
      ? found
          .map(
            (x) =>
              `<article class="panel admin-account-card"><span class="record-icon">${icon("user")}</span><div class="admin-account-summary"><h2>${esc(x.full_name)}</h2><p>${esc(x.student_number)} ${registrationBadge(x.registration_status)}</p><small class="muted">${esc(x.email || "No email on file")}${x.phone_number ? " · " + esc(x.phone_number) : ""} · Joined ${formatDate(x.created_at)}</small></div><div class="actions"><a class="btn secondary" href="#staff/students/${esc(x.user_id)}" aria-label="View ${esc(x.full_name)}">View account</a></div></article>`,
          )
          .join("")
      : empty(
          "No student accounts found.",
          "Try a different name, student number, email, or status.",
          '<button class="btn secondary" id="reset-student-search">Clear filters</button>',
        );
    $("#clear-student-filters").hidden = !query && !status;
    const reset = $("#reset-student-search");
    if (reset)
      reset.onclick = () => {
        $("#student-search").value = "";
        $("#student-status").value = "";
        filter();
      };
  };
  $("#student-search").oninput = filter;
  $("#student-status").onchange = filter;
  $("#clear-student-filters").onclick = () => {
    $("#student-search").value = "";
    $("#student-status").value = "";
    filter();
  };
  filter();
}

async function staffSettingsPage() {
  if (admin.role !== "super_admin") {
    workspace(
      heading(
        "Settings",
        "Integration configuration is restricted to Super Administrators.",
      ) +
        empty(
          "Super Administrator access required.",
          "Your current staff role cannot view or change integration settings.",
          '<a class="btn secondary" href="#staff">Back to the campus desk</a>',
        ),
      true,
    );
    return;
  }
  const rows = await api("admin/settings");
  if (!Array.isArray(rows))
    throw Error("The integration settings could not be loaded.");
  const specifications = [
    {
      key: "textbee_api_key",
      label: "TextBee API key",
      secret: true,
      group: "sms",
    },
    {
      key: "textbee_base_url",
      label: "TextBee base URL",
      url: true,
      group: "sms",
    },
    { key: "emailjs_service_id", label: "EmailJS service ID", group: "email" },
    {
      key: "emailjs_template_id",
      label: "EmailJS template ID",
      group: "email",
    },
    {
      key: "emailjs_public_key",
      label: "EmailJS public key",
      secret: true,
      group: "email",
    },
    {
      key: "emailjs_base_url",
      label: "EmailJS base URL",
      url: true,
      group: "email",
    },
  ];
  const stored = new Map(rows.map((row) => [row.key, row]));
  const settingField = (spec) => {
    const row = stored.get(spec.key) || {
      value: null,
      is_set: false,
      source: "unset",
    };
    const source =
      {
        database: "Saved configuration",
        environment: "Environment",
        unset: "Not configured",
      }[row.source] || "Not configured";
    const placeholder = spec.secret
      ? row.is_set
        ? "Configured — leave blank to keep"
        : "Enter a new key"
      : "";
    const control = field(
      spec.key,
      spec.label,
      spec.secret ? "password" : spec.url ? "url" : "text",
      spec.secret ? "" : row.value || "",
      `autocomplete="${spec.secret ? "new-password" : "off"}" placeholder="${placeholder}" ${spec.secret ? "data-setting-secret" : ""}`,
    );
    return `<div class="setting-field">${control}<div class="setting-meta"><span>${esc(source)}${row.is_set ? " · Value set" : ""}</span>${row.updated_at ? `<span>Updated ${formatDate(row.updated_at)}</span>` : ""}</div>${row.source === "database" && row.is_set ? `<label class="setting-clear"><input type="checkbox" id="clear-${spec.key}" data-clear-setting="${spec.key}"> Clear saved override</label>` : ""}</div>`;
  };
  const provider = (group, title, copy, glyph) => {
    const fields = specifications.filter((spec) => spec.group === group);
    const complete = fields.every((spec) => stored.get(spec.key)?.is_set);
    return `<section class="panel settings-provider" aria-labelledby="${group}-settings-title"><div class="settings-provider-heading"><span class="record-icon">${icon(glyph)}</span><div><h2 id="${group}-settings-title">${title}</h2><p>${copy}</p></div><span class="badge ${complete ? "" : "pending"}">${complete ? "Configuration present" : "Needs configuration"}</span></div>${fields.map(settingField).join("")}</section>`;
  };
  workspace(
    heading(
      "Settings",
      "Keep campus notification services configured and ready.",
    ) +
      `${DEMO ? '<div class="notice">Local demo: these settings do not contact TextBee or EmailJS. Entered keys are never stored; the demo keeps only a masked configured state.</div>' : ""}<div class="form-with-aside settings-layout"><form id="settings-form" class="settings-form">${provider("sms", "TextBee SMS", "SMS delivery through your linked TextBee gateway.", "phone")}${provider("email", "EmailJS email", "Email delivery using your connected service and message template.", "mail")}<div class="panel settings-actions"><div id="settings-changes" class="muted" role="status">No unsaved changes</div>${statusMessage}<div class="form-actions"><button class="btn secondary" id="discard-settings" type="button">Discard edits</button>${submit("Save settings")}</div></div></form><aside class="guidance"><div class="step-icon">${icon("shield")}</div><h3>Keep existing keys intact.</h3><p>Blank key fields keep the current key. Enter a new key only when replacing it.</p><p>Clearing a saved override may fall back to a value configured in the server environment. It does not necessarily turn delivery off.</p><h3>Configuration, not a connection test.</h3><p>A configured value does not confirm delivery. This page updates the existing integrations; it does not send test messages.</p></aside></div>`,
    true,
  );
  const form = $("#settings-form");
  const changes = () => {
    const result = {};
    for (const spec of specifications) {
      const input = form.elements.namedItem(spec.key);
      const row = stored.get(spec.key);
      if (form.querySelector(`[data-clear-setting="${spec.key}"]`)?.checked) {
        result[spec.key] = null;
        continue;
      }
      const value = input.value.trim();
      if (spec.secret) {
        if (value) result[spec.key] = value;
      } else if (value !== String(row?.value || "").trim())
        result[spec.key] = value || null;
    }
    return result;
  };
  const updateChanges = () => {
    for (const checkbox of form.querySelectorAll("[data-clear-setting]")) {
      const input = form.elements.namedItem(checkbox.dataset.clearSetting);
      input.disabled = checkbox.checked;
      const toggle = input.parentElement.querySelector(".password-toggle");
      if (toggle) toggle.disabled = checkbox.checked;
    }
    const count = Object.keys(changes()).length;
    $("#settings-changes").textContent = count
      ? `${count} unsaved ${count === 1 ? "change" : "changes"}`
      : "No unsaved changes";
  };
  form.addEventListener("input", updateChanges);
  form.addEventListener("change", updateChanges);
  $("#discard-settings").onclick = () => {
    form.reset();
    form
      .querySelectorAll("[aria-invalid]")
      .forEach((input) => input.removeAttribute("aria-invalid"));
    form
      .querySelectorAll(".field-error")
      .forEach((error) => (error.textContent = ""));
    $(".form-status", form).textContent = "";
    updateChanges();
  };
  bindForm(form, async () => {
    const settings = changes();
    if (!Object.keys(settings).length) {
      $(".form-status", form).textContent = "No changes to save.";
      return;
    }
    for (const spec of specifications) {
      const value = settings[spec.key];
      if (!value) continue;
      let error = "";
      if (spec.secret && value.includes("********"))
        error = "Enter a replacement key, not a masked value.";
      if (spec.url) {
        try {
          if (!["http:", "https:"].includes(new URL(value).protocol))
            error = "Use an HTTP or HTTPS address.";
        } catch {
          error = "Enter a valid service address.";
        }
      }
      if (error) {
        const input = form.elements.namedItem(spec.key);
        input.setAttribute("aria-invalid", "true");
        $(`#${spec.key}-error`, form).textContent = error;
        input.focus();
        throw Error(error);
      }
    }
    await api("admin/settings", { method: "PATCH", body: { settings } });
    form
      .querySelectorAll("[data-setting-secret]")
      .forEach((input) => (input.value = ""));
    await renderRoute();
    toast(
      DEMO
        ? "Demo settings saved. No provider was contacted."
        : "Settings saved.",
    );
  });
  updateChanges();
}
async function staffPage(section = "", id = "") {
  if (!(await requireStaff())) return;
  if (admin.role === "ac_reviewer" && section !== "registrations") {
    go("staff/registrations");
    return;
  }
  if (section === "students") {
    await staffStudentsPage(id);
    return;
  }
  if (section === "accounts") {
    await staffAccountsPage(id);
    return;
  }
  if (section === "settings") {
    await staffSettingsPage();
    return;
  }
  if (section === "inventory" || section === "item") {
    await lookups("admin");
    items = await api("admin/items");
    if (section === "item") {
      const item =
        id === "new" ? {} : items.find((x) => Number(x.item_id) === Number(id));
      if (!item) throw Error("The inventory item was not found.");
      workspace(
        heading(
          id === "new" ? "Record a campus find." : "Edit this campus find.",
          "Keep the details ready for its owner.",
          '<a class="text-link" href="#staff/inventory">← Item inventory</a>',
        ) +
          `<div class="form-with-aside"><form class="panel" id="inventory-form">${field("title", "Item title", "text", item.title, 'required maxlength="150"')}<div class="form-grid">${selectField("category_id", "Category", options(categories, "category_id", "name", item.category_id), "required")}${selectField("location_id", "Found at", options(locations, "location_id", "name", item.location_id), "required")}</div>${textField("description", "Description", item.description, 'maxlength="2000"')}<div class="form-grid">${field("date_found", "Date found", "date", item.date_found?.slice(0, 10), 'max="' + today() + '"')}${field("time_found", "Time found", "time", item.time_found)}</div>${
            id === "new"
              ? ""
              : selectField(
                  "status",
                  "Status",
                  options(
                    [
                      { v: "unclaimed", n: "Awaiting owner" },
                      { v: "claimed", n: "Reunited / claimed" },
                      { v: "archived", n: "Archived" },
                    ],
                    "v",
                    "n",
                    item.status,
                  ),
                  "required",
                )
          }${id === "new" ? uploadField("images", "Item photos (optional)") : ""}${statusMessage}<div class="form-actions"><a class="btn secondary" href="#staff/inventory">Cancel</a>${submit("Save found item")}</div></form><aside class="guidance"><h3>A useful listing starts here.</h3><p>Record the item’s appearance and where it was found. Keep private identifiers out of the public description so they can be used to verify ownership.</p><p>${id === "new" ? "New items start as awaiting owner." : "Editing affects only the selected inventory record."}</p></aside></div>`,
        true,
      );
      bindUpload($("#inventory-form"));
      bindForm($("#inventory-form"), async (data, form) => {
        await api(
          id === "new" ? "admin/items/add" : `admin/items/update/${id}`,
          {
            method: id === "new" ? "POST" : "PATCH",
            body:
              id === "new"
                ? inventoryPayload(data, form)
                : Object.fromEntries(data),
          },
        );
        go("staff/inventory");
        toast("Found item saved.");
      });
      return;
    }
    workspace(
      heading(
        "Found item inventory",
        "Every find, safely accounted for.",
        '<a class="btn" href="#staff/item/new">Add found item ' +
          icon("arrow") +
          "</a>",
      ) +
        `<div class="inventory-tools"><div class="filters"><label class="search">${icon("search")}<input id="inventory-search" type="search" aria-label="Search inventory" placeholder="Search a find, detail, or campus location"></label><select id="inventory-status" aria-label="Filter inventory by status"><option value="">Every status</option><option value="unclaimed">Awaiting owner</option><option value="claimed">Reunited</option><option value="archived">Archived</option></select></div><div class="results-toolbar"><p id="inventory-count" class="results-summary" role="status"></p><button class="clear-filters" id="clear-inventory" hidden>Clear filters</button></div></div><div class="panel table-wrap"><table id="inventory-table"><thead><tr><th>Campus find</th><th>Found at</th><th>Status</th><th>Action</th></tr></thead><tbody id="inventory-rows"></tbody></table><div id="inventory-empty" hidden></div></div>`,
      true,
    );
    const renderInventory = () => {
      const query = $("#inventory-search").value.trim().toLowerCase();
      const status = $("#inventory-status").value;
      const rows = items.filter(
        (item) =>
          (!status || item.status === status) &&
          (!query ||
            [item.title, item.description, item.location_found].some((value) =>
              String(value || "")
                .toLowerCase()
                .includes(query),
            )),
      );
      $("#inventory-rows").innerHTML = rows
        .map(
          (item) =>
            `<tr><td><strong>${esc(item.title)}</strong><small>${formatDate(item.date_found)}</small></td><td>${esc(item.location_found || locations.find((location) => Number(location.location_id) === Number(item.location_id))?.name || "Campus")}</td><td>${badge(item.status)}</td><td><a class="text-link" href="#staff/item/${Number(item.item_id)}" aria-label="Edit ${esc(item.title)}">Edit item</a></td></tr>`,
        )
        .join("");
      $("#inventory-count").textContent =
        `${rows.length} ${rows.length === 1 ? "find" : "finds"} in this view`;
      $("#clear-inventory").hidden = !query && !status;
      $("#inventory-table").hidden = !rows.length;
      $("#inventory-empty").hidden = !!rows.length;
      if (!rows.length)
        $("#inventory-empty").innerHTML = empty(
          items.length
            ? "No finds match this view."
            : "No found items recorded.",
          items.length
            ? "Clear the filters or try another search."
            : "New campus finds will appear here.",
        );
    };
    $("#inventory-search").oninput = renderInventory;
    $("#inventory-status").onchange = renderInventory;
    $("#clear-inventory").onclick = () => {
      $("#inventory-search").value = "";
      $("#inventory-status").value = "";
      renderInventory();
    };
    renderInventory();
    return;
  }
  if (section === "claims") {
    if (id) {
      const claim = await api(`admin/claims/${id}`);
      workspace(
        heading(
          "Review ownership claim",
          claim.claim_code,
          '<a class="text-link" href="#staff/claims">← All claims</a>',
        ) +
          `<div class="form-with-aside"><div class="panel record-detail"><h2>${esc(claim.item_title)}</h2>${badge(claim.status)}<dl class="details-list"><div><dt>Student</dt><dd>${esc(claim.full_name)}</dd></div><div><dt>Student number</dt><dd>${esc(claim.student_number)}</dd></div><div><dt>Submitted</dt><dd>${formatDate(claim.created_at)}</dd></div></dl><h3>Ownership evidence</h3>${evidenceHTML(claim)}${claim.status === "pending" ? '<div class="actions"><button class="btn" id="approve-claim">Approve claim</button><button class="btn secondary" id="reject-claim">Do not approve</button></div>' : ""}</div><aside class="guidance"><h3>Match the evidence, not just the photo.</h3><p>Check details that only the owner would know. Review the physical item before deciding. Approval marks the item as claimed.</p></aside></div>`,
        true,
      );
      for (const [selector, status] of [
        ["#approve-claim", "approved"],
        ["#reject-claim", "rejected"],
      ])
        if ($(selector))
          $(selector).onclick = () =>
            confirmDialog(
              status === "approved"
                ? "Approve this ownership claim?"
                : "Do not approve this claim?",
              `${claim.full_name}’s claim for ${claim.item_title} will be marked ${status}. Please verify the evidence before continuing.`,
              status === "approved" ? "Approve claim" : "Confirm decision",
              async () => {
                await api(`admin/claims/update/${id}`, {
                  method: "PATCH",
                  body: { status },
                });
                toast("Claim review saved.");
                await staffPage("claims", id);
              },
              status !== "approved",
            );
      return;
    }
    const claims = await api("admin/claims");
    workspace(
      heading("Ownership claims", "Give every reunion the care it deserves.") +
        `<div class="record-list">${claims.length ? claims.map((c) => `<a class="record-row panel" href="#staff/claims/${Number(c.claim_id)}"><span class="record-icon">${icon("shield")}</span><span class="record-main"><strong>${esc(c.item_title)}</strong><small>${esc(c.full_name)} · ${esc(c.claim_code)}</small></span>${badge(c.status)}${icon("arrow")}</a>`).join("") : empty("The review queue is clear.", "New ownership claims will appear here.")}</div>`,
      true,
    );
    return;
  }
  if (section === "registrations") {
    const rows = await api("admin/registration-requests");
    if (id) {
      const record = await api(`admin/users/${id}`);
      workspace(
        heading(
          "Review student registration",
          "Verify the student ID before approving access.",
          '<a class="text-link" href="#staff/registrations">← Registration queue</a>',
        ) +
          `<div class="panel record-detail"><h2>${esc(record.full_name)}</h2><dl class="details-list"><div><dt>Student number</dt><dd>${esc(record.student_number)}</dd></div><div><dt>Email</dt><dd>${esc(record.email || "Not provided")}</dd></div></dl>${record.student_id_image?.url ? `<img class="student-id" src="${imageSource(record.student_id_image.url)}" alt="Student ID submitted for review">` : `<div class="notice">${DEMO ? "The sample registration has no stored ID image. Demo reviews demonstrate the interface only." : "No student ID image is available. Verify this with the student before approving."}</div>`}${record.registration_status === "pending" ? '<div class="actions"><button class="btn" id="approve-student">Approve registration</button><button class="btn secondary" id="reject-student">Reject registration</button></div>' : badge(record.registration_status)}</div>`,
        true,
      );
      for (const [selector, action] of [
        ["#approve-student", "approve"],
        ["#reject-student", "reject"],
      ])
        if ($(selector))
          $(selector).onclick = () =>
            confirmDialog(
              action === "approve"
                ? "Approve this student registration?"
                : "Reject this student registration?",
              `This decision applies to ${record.full_name} (${record.student_number}).`,
              action === "approve"
                ? "Approve registration"
                : "Reject registration",
              async () => {
                await api(`admin/registration-requests/${action}/${id}`, {
                  method: "PATCH",
                });
                go("staff/registrations");
                toast("Registration review saved.");
              },
              action === "reject",
            );
      return;
    }
    workspace(
      heading(
        "Registration review",
        "Help students join a verified campus community.",
      ) +
        `<div class="record-list">${rows.length ? rows.map((r) => `<a class="record-row panel" href="#staff/registrations/${Number(r.user_id)}"><span class="record-icon">${icon("user")}</span><span class="record-main"><strong>${esc(r.full_name)}</strong><small>${esc(r.student_number)}</small></span>${badge("pending")}${icon("arrow")}</a>`).join("") : empty("Everyone’s been reviewed.", "New student registrations will appear here.")}</div>`,
      true,
    );
    return;
  }
  const counts = await api("admin/dashboard");
  const claims = await api("admin/claims");
  workspace(
    heading(
      "A good day for a reunion.",
      "Here’s what needs a little attention at your campus desk.",
      `<a class="btn" href="#staff/item/new">Record a find ${icon("arrow")}</a>`,
    ) +
      `<div class="stats-grid">${[
        ["unclaimed_items", "Finds awaiting owners", "staff/inventory"],
        ["pending_claims", "Claims to review", "staff/claims"],
        ["pending_registrations", "Students to verify", "staff/registrations"],
        ["active_lost_reports", "Active lost reports", ""],
      ]
        .map(
          ([key, label, url]) =>
            `<${url ? 'a href="#' + url + '"' : "div"} class="stat panel"><span>${esc(label)}</span><strong>${Number(counts[key]) || 0}</strong>${url ? icon("arrow") : ""}</${url ? "a" : "div"}>`,
        )
        .join(
          "",
        )}</div><div class="section-title"><div><h2>On the desk</h2><p>The latest ownership claims.</p></div><a class="text-link" href="#staff/claims">View all ${icon("arrow")}</a></div><div class="record-list">${
        claims
          .slice(0, 4)
          .map(
            (c) =>
              `<a class="record-row panel" href="#staff/claims/${Number(c.claim_id)}"><span class="record-icon">${icon("shield")}</span><span class="record-main"><strong>${esc(c.item_title)}</strong><small>${esc(c.full_name)} · ${esc(c.claim_code)}</small></span>${badge(c.status)}${icon("arrow")}</a>`,
          )
          .join("") || empty("All caught up.", "New claims will appear here.")
      }</div>`,
    true,
  );
}
let modalReturnFocus;
function confirmDialog(title, copy, action, handler, danger = true) {
  const modal = $("#modal");
  modalReturnFocus = document.activeElement;
  modal.innerHTML = `<div class="modal-heading"><span class="record-icon">${icon("shield")}</span><button class="icon-btn" data-close aria-label="Close dialog">×</button></div><h2 id="modal-title">${esc(title)}</h2><p>${esc(copy)}</p><div class="form-status" role="status"></div><div class="actions"><button class="btn secondary" data-close>Go back</button><button class="btn ${danger ? "danger" : ""}" id="confirm-action">${esc(action)}</button></div>`;
  modal
    .querySelectorAll("[data-close]")
    .forEach((b) => (b.onclick = () => modal.close()));
  modal.showModal();
  modal.querySelector(".btn.secondary").focus();
  $("#confirm-action").onclick = async (e) => {
    const button = e.currentTarget;
    button.disabled = true;
    modal.querySelectorAll("[data-close]").forEach((b) => (b.disabled = true));
    modal.dataset.busy = "true";
    try {
      await handler();
      modal.close();
    } catch (error) {
      $(".form-status", modal).textContent = error.message;
      button.disabled = false;
      modal
        .querySelectorAll("[data-close]")
        .forEach((b) => (b.disabled = false));
    } finally {
      delete modal.dataset.busy;
    }
  };
}
$("#modal").addEventListener("click", (e) => {
  if (e.target === $("#modal") && !$("#modal").dataset.busy) {
    const r = $("#modal").getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      $("#modal").close();
  }
});
$("#modal").addEventListener("cancel", (e) => {
  if ($("#modal").dataset.busy) e.preventDefault();
});
$("#modal").addEventListener("close", () => {
  modalReturnFocus?.isConnected && modalReturnFocus.focus();
});
function motion() {
  revealObserver?.disconnect();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document
      .querySelectorAll(".reveal")
      .forEach((el) => el.classList.add("revealed"));
    return;
  }
  if (!("IntersectionObserver" in window)) return;
  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08 },
  );
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.setProperty("--stagger", `${Math.min(i % 4, 3) * 55}ms`);
    el.classList.add("reveal-ready");
    revealObserver.observe(el);
  });
}
async function enhanceLanding() {
  const board = $(".hero-board");
  if (board) {
    board.innerHTML = `<div class="hero-scene"><img class="hero-scene-image" src="assets/campus-still-life.png" alt="Sage bottle, leather wallet, headphones, notebook and keys arranged on maroon display platforms" width="1536" height="1024" fetchpriority="high"><div class="hero-ambient-light" aria-hidden="true"></div><span class="scene-label">Little things. Real stories.</span><span class="scene-ticket">${icon("shield")} Kept safe. Until it’s yours again.</span></div>`;
    board.classList.add("rich-board");
    board.classList.remove("fade-in");
  }
  const motionToggle = document.createElement("button");
  motionToggle.type = "button";
  motionToggle.className = "motion-toggle";
  const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
  let manuallyPaused = false;
  let heroVisible = true;
  const updateHeroMotion = () => {
    const reduced = motionPreference.matches;
    const paused = manuallyPaused || reduced || !heroVisible || document.hidden;
    board.dataset.motion = paused ? "paused" : "playing";
    motionToggle.disabled = reduced;
    motionToggle.textContent = reduced
      ? "Motion off"
      : manuallyPaused
        ? "Play motion"
        : "Pause motion";
    motionToggle.setAttribute(
      "aria-pressed",
      String(reduced || manuallyPaused),
    );
    motionToggle.setAttribute(
      "aria-label",
      reduced
        ? "Motion is off to match your preference"
        : manuallyPaused
          ? "Play scene and lighting animation"
          : "Pause scene and lighting animation",
    );
  };
  motionToggle.onclick = () => {
    manuallyPaused = !manuallyPaused;
    updateHeroMotion();
  };
  board.append(motionToggle);
  motionPreference.addEventListener("change", updateHeroMotion);
  document.addEventListener("visibilitychange", updateHeroMotion);
  const heroObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          ([entry]) => {
            heroVisible = entry.isIntersecting;
            updateHeroMotion();
          },
          { threshold: 0 },
        )
      : null;
  heroObserver?.observe(board.closest(".hero"));
  updateHeroMotion();
  disposeHeroMotion = () => {
    heroObserver?.disconnect();
    motionPreference.removeEventListener("change", updateHeroMotion);
    document.removeEventListener("visibilitychange", updateHeroMotion);
  };
  const copy = $(".hero-copy");
  copy?.classList.add("hero-arrive");
  document
    .querySelectorAll("#catalog-preview .item-card,.steps>div,.cta-band")
    .forEach((el) => el.classList.add("reveal"));
  let landingCategories = [];
  if (!DEMO && !student) {
    $("#catalog-preview .item-grid").innerHTML = empty(
      "Your campus finds are one sign-in away.",
      "Sign in with your approved student account to view the current found-item catalog.",
      '<a class="btn" href="#login">Sign in to browse</a>',
    );
  } else if (DEMO) {
    const { demoHighlights, demoCategories } = await import("./demo.js");
    landingCategories = demoCategories();
    $("#catalog-preview .item-grid").innerHTML = demoHighlights()
      .map(itemCard)
      .join("");
    bindSaves();
  } else {
    await lookups();
    landingCategories = categories;
    items = await api("public/items");
    $("#catalog-preview .item-grid").innerHTML = items.length
      ? items.slice(0, 4).map(itemCard).join("")
      : empty(
          "A quiet day at the recovery desk.",
          "New campus finds will appear here.",
        );
    bindSaves();
  }
  $("#catalog-preview .chips").innerHTML =
    '<a class="chip active" href="#catalog">All finds</a>' +
    landingCategories
      .map(
        (category) =>
          `<a class="chip" href="#catalog?category=${Number(category.category_id)}">${esc(category.name)}</a>`,
      )
      .join("");

  const search = $("#home-search");
  if (search)
    search.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        go("catalog?q=" + encodeURIComponent(search.value));
      }
    });
  motion();
}
async function renderRoute() {
  const version = ++routeVersion;
  beginView();
  revealObserver?.disconnect();
  disposeHeroMotion();
  disposeHeroMotion = () => {};
  uploadUrls.forEach(URL.revokeObjectURL);
  uploadUrls = [];
  if ($("#modal").open && !$("#modal").dataset.busy) $("#modal").close();
  const { path } = routeParts();
  const [name, id, third] = path.split("/");
  header();
  main.setAttribute("aria-busy", "true");
  main.innerHTML =
    '<div class="page-loading" role="status"><span class="loader"></span>Getting things ready…</div>';
  window.scrollTo({ top: 0, behavior: "instant" });
  try {
    if (name === "home" || name === "how") {
      landing();
      await enhanceLanding();
      if (name === "how")
        $("#how-section")?.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
    } else if (name === "login") await loginPage();
    else if (name === "staff-login") await loginPage(true);
    else if (name === "register") await registerPage();
    else if (name === "registration-pending")
      successPage(
        "You’re on the list.",
        "Your registration is waiting for campus verification. You can sign in after your account is approved.",
        '<a class="btn" href="#login">Back to sign in</a><a class="btn secondary" href="#home">Back to the community</a>',
      );
    else if (name === "forgot" || name === "reset-password")
      forgotPage(name === "reset-password");
    else if (name === "catalog" || name === "saved")
      await catalogPage(name === "saved");
    else if (name === "item") await itemPage(id);
    else if (name === "report" && id) await reportsPage(id);
    else if (name === "report") {
      reportStep = reportDraft.title ? reportStep : 1;
      await reportPage();
    } else if (name === "reports") await reportsPage();
    else if (name === "claim") await claimPage(id);
    else if (name === "claims") await claimsPage(id);
    else if (name === "notifications") await notificationsPage();
    else if (name === "profile") await profilePage();
    else if (name === "staff") await staffPage(id, third);
    else
      main.innerHTML = `<section class="container section">${empty("That page has wandered off.", "Let’s get you back to familiar ground.", '<a class="btn" href="#home">Back home</a>')}</section>`;
    if (version !== routeVersion) return;
    bindImageErrors();
    motion();
    header();
    document.title = `${name === "home" ? "Back where it belongs" : name.replaceAll("-", " ").replace(/^./, (c) => c.toUpperCase())} | PUP-SPOT`;
  } catch (error) {
    if (version !== routeVersion) return;
    if (error.status === 401) {
      if (name === "staff") {
        admin = null;
        go("staff-login");
      } else {
        student = null;
        go("login?next=" + encodeURIComponent(path));
      }
      return;
    }
    main.innerHTML = `<section class="container section">${empty("We couldn’t load this just yet.", error.message, `<button class="btn" id="retry-route">Try again</button><a class="btn secondary" href="#home">Back home</a>`)}</section>`;
    $("#retry-route").onclick = renderRoute;
  } finally {
    if (version === routeVersion) {
      main.removeAttribute("aria-busy");
    }
  }
}
function bindImageErrors() {
  document.querySelectorAll("img:not([data-error-bound])").forEach((img) => {
    img.dataset.errorBound = "true";
    img.addEventListener(
      "error",
      () => {
        if (img.closest(".brand")) return;
        const holder = img.parentElement;
        img.remove();
        const fallback = document.createElement("div");
        fallback.className = "no-image";
        fallback.textContent = "Image unavailable";
        holder.prepend(fallback);
      },
      { once: true },
    );
  });
}
let scrollTick = false;
window.addEventListener(
  "scroll",
  () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      const distance = window.scrollY;
      $("#header").classList.toggle("scrolled", distance > 24);
      const total = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty(
        "--scroll-progress",
        total > 0 ? Math.max(0, Math.min(1, distance / total)) : 0,
      );
      scrollTick = false;
    });
  },
  { passive: true },
);
$(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView({ behavior: "instant" });
});
window.addEventListener("hashchange", renderRoute);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#navigation")?.classList.contains("open")) {
    $("#navigation").classList.remove("open");
    $(".mobile-toggle").setAttribute("aria-expanded", "false");
    $(".mobile-toggle").focus();
  }
});
if (DEMO) {
  $("#demo-banner").hidden = false;
  $("#reset-demo").onclick = () =>
    confirmDialog(
      "Reset the local demo?",
      "This clears only PUP-SPOT sample records and demo sessions on this browser.",
      "Reset demo",
      async () => {
        const { resetDemo } = await import("./demo.js");
        resetDemo();
      },
    );
}
async function boot() {
  if (DEMO) {
    const results = await Promise.allSettled([
      api("public/auth/me"),
      api("admin/auth/me"),
    ]);
    student = results[0].status === "fulfilled" ? results[0].value : null;
    admin = results[1].status === "fulfilled" ? results[1].value : null;
  } else {
    const scope = routeParts().path.startsWith("staff") ? "admin" : "public";
    try {
      const result = await api(scope + "/auth/me");
      if (scope === "admin") admin = result;
      else student = result;
    } catch {
      /* A signed-out session is expected; individual pages show service errors. */
    }
  }
  await renderRoute();
}
boot();
