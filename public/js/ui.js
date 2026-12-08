export const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export const today = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
export const formatDate = (value) => {
  if (!value) return "Date not recorded";
  const d = new Date(String(value).slice(0, 10) + "T12:00:00+08:00");
  return Number.isNaN(d.getTime())
    ? "Date not recorded"
    : new Intl.DateTimeFormat("en", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Manila",
      }).format(d);
};
export function imageSource(value) {
  try {
    const url = new URL(value || "", location.href);
    return value &&
      ["http:", "https:", "blob:"].includes(url.protocol) &&
      (url.origin === location.origin ||
        url.protocol === "https:" ||
        url.protocol === "blob:")
      ? esc(url.href)
      : "";
  } catch {
    return "";
  }
}
export function options(
  rows,
  key,
  value,
  selected = "",
  placeholder = "Choose an option",
) {
  return (
    `<option value="">${esc(placeholder)}</option>` +
    rows
      .map(
        (x) =>
          `<option value="${esc(x[key])}" ${String(x[key]) === String(selected) ? "selected" : ""}>${esc(x[value])}</option>`,
      )
      .join("")
  );
}
export function field(name, label, type = "text", value = "", extra = "") {
  const mark = extra.includes("required")
    ? ' <span class="required-marker" aria-hidden="true">*</span>'
    : "";
  const input = `<input id="${name}" name="${name}" type="${type}" value="${esc(value)}" ${extra} aria-describedby="${name}-error">`;
  return `<div class="field"><label for="${name}">${label}${mark}</label>${type === "password" ? `<div class="password-control">${input}<button type="button" class="password-toggle" aria-label="Show ${esc(label.toLowerCase())}" aria-controls="${name}" aria-pressed="false">Show</button></div>` : input}<small id="${name}-error" class="field-error"></small></div>`;
}
export function selectField(name, label, opts, extra = "") {
  const mark = extra.includes("required")
    ? ' <span class="required-marker" aria-hidden="true">*</span>'
    : "";
  return `<div class="field"><label for="${name}">${label}${mark}</label><select id="${name}" name="${name}" ${extra} aria-describedby="${name}-error">${opts}</select><small id="${name}-error" class="field-error"></small></div>`;
}
export function textField(name, label, value = "", extra = "") {
  const mark = extra.includes("required")
    ? ' <span class="required-marker" aria-hidden="true">*</span>'
    : "";
  return `<div class="field"><label for="${name}">${label}${mark}</label><textarea id="${name}" name="${name}" ${extra} aria-describedby="${name}-error">${esc(value)}</textarea><small id="${name}-error" class="field-error"></small></div>`;
}
export function validateFiles(files, max = 5) {
  if (files.length > max)
    return `Choose up to ${max} image${max === 1 ? "" : "s"}.`;
  for (const file of files) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
      return "Choose a JPEG, PNG, or WebP image.";
    if (!file.size) return "This image is empty. Choose another file.";
    if (file.size > 5242880) return "Each image must be 5 MB or smaller.";
  }
  return "";
}
export function validate(form) {
  let valid = true;
  let first;
  for (const input of form.querySelectorAll("input,select,textarea")) {
    input.setCustomValidity("");
    let error = "";
    if (
      input.type !== "file" &&
      input.type !== "password" &&
      typeof input.value === "string" &&
      input.required &&
      !input.value.trim()
    )
      error = "This field is required.";
    else if (input.validity.valueMissing)
      error =
        input.type === "file"
          ? "Choose an image to continue."
          : "This field is required.";
    else if (input.validity.typeMismatch)
      error =
        input.type === "url"
          ? "Enter a valid service address."
          : "Enter a valid email address.";
    else if (input.validity.tooShort)
      error = `Use at least ${input.minLength} characters.`;
    else if (input.validity.patternMismatch)
      error =
        input.name === "phone_number"
          ? "Use 09XXXXXXXXX or +639XXXXXXXXX."
          : "Check the format of this value.";
    else if (input.validity.rangeOverflow)
      error = "The date cannot be in the future.";
    if (
      input.name === "password" &&
      input.value &&
      input.value.length < 8 &&
      input.minLength === 8
    )
      error = "Use at least 8 characters.";
    if (
      input.name === "confirm_password" &&
      input.value !== form.elements.password?.value
    )
      error = "The passwords do not match.";
    if (input.type === "file")
      error = validateFiles([...input.files], input.multiple ? 5 : 1) || error;
    if (input.name === "time_lost" || input.name === "time_found") {
      const date =
        form.elements[input.name === "time_lost" ? "date_lost" : "date_found"]
          ?.value;
      if (
        date &&
        input.value &&
        new Date(`${date}T${input.value}:00+08:00`) > new Date()
      )
        error = "The time cannot be in the future (Philippine time).";
    }
    const helper = form.querySelector(`#${input.id}-error`);
    if (helper) helper.textContent = error;
    input.setAttribute("aria-invalid", String(!!error));
    if (error) {
      valid = false;
      first ||= input;
    }
  }
  first?.focus();
  return valid;
}
export function bindForm(form, handler) {
  form.noValidate = true;
  if (form.querySelector("[required]")) {
    const hint = document.createElement("p");
    hint.className = "required-hint";
    hint.textContent = "Fields marked * are required.";
    form.prepend(hint);
  }
  form.querySelectorAll(".password-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const input = form.elements.namedItem(
        button.getAttribute("aria-controls"),
      );
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      button.textContent = show ? "Hide" : "Show";
      button.setAttribute("aria-pressed", String(show));
      const label = form
        .querySelector(`label[for="${input.id}"]`)
        .textContent.replace("*", "")
        .trim()
        .toLowerCase();
      button.setAttribute("aria-label", `${show ? "Hide" : "Show"} ${label}`);
    });
  });
  form.addEventListener("input", (e) => {
    if (e.target.hasAttribute("aria-invalid")) {
      e.target.removeAttribute("aria-invalid");
      const h = form.querySelector(`#${e.target.id}-error`);
      if (h) h.textContent = "";
    }
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.dataset.busy === "1" || !validate(form)) return;
    const status = form.querySelector(".form-status");
    if (status) {
      status.textContent = "";
      status.className = "form-status";
    }
    form.dataset.busy = "1";
    const buttons = [...form.querySelectorAll('button[type="submit"]')];
    const labels = buttons.map((x) => x.innerHTML);
    buttons.forEach((x) => {
      x.disabled = true;
      x.textContent = "Please wait…";
    });
    try {
      await handler(new FormData(form), form);
    } catch (error) {
      if (status) {
        status.textContent =
          error.message || "Something went wrong. Please try again.";
        status.classList.add("error");
        status.tabIndex = -1;
        status.focus();
      }
    } finally {
      form.dataset.busy = "0";
      buttons.forEach((x, i) => {
        x.disabled = false;
        x.innerHTML = labels[i];
      });
    }
  });
}
