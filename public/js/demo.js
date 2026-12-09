// Front-end fixtures only. This module is loaded exclusively with ?demo=1.
const KEY = "pup-spot-demo-v1";
const SESSION = "pup-spot-demo-session";
const categories = [
  "Personal belongings",
  "Wallets",
  "Electronics",
  "Keys",
  "Bags",
  "School essentials",
].map((name, i) => ({ category_id: i + 1, name }));
const locations = [
  "Library",
  "Main building",
  "Computer laboratory",
  "Student lounge",
  "Covered court",
  "Canteen",
  "Main gate",
].map((name, i) => ({ location_id: i + 1, name }));
export const demoCategories = () => structuredClone(categories);
const questions = [
  "Describe the item.",
  "Describe its physical characteristics.",
  "What was inside the item?",
  "List any unique identifiers.",
  "Do you have a receipt or other document? Describe it.",
].map((label, i) => ({ question_id: i + 1, label }));
const user = {
  user_id: 1,
  full_name: "Alex Santos",
  student_number: "2023-00001-MN-0",
  email: "student@pup.edu.ph",
  phone_number: "09171234567",
  default_contact_pref: "email",
  registration_status: "approved",
};
const rows = [
  [
    "Sage green water bottle",
    1,
    1,
    "bottle",
    "#e5ece5",
    "A sage green insulated bottle with a white sticker. Found on a library desk.",
  ],
  [
    "Brown leather wallet",
    2,
    2,
    "wallet",
    "#efe6dc",
    "A small brown leather wallet. Contents kept private for ownership verification.",
  ],
  [
    "Wireless headphones",
    3,
    3,
    "headphones",
    "#e8e5ef",
    "Charcoal over-ear headphones, found in the computer laboratory.",
  ],
  [
    "Keys with a blue lanyard",
    4,
    4,
    "keys",
    "#e0e8ee",
    "Two metal keys attached to a blue fabric lanyard.",
  ],
  [
    "Sand canvas backpack",
    5,
    5,
    "backpack",
    "#eee7d8",
    "A sand-colored canvas backpack with a front zip pocket.",
  ],
  [
    "Blue spiral notebook",
    6,
    6,
    "notebook",
    "#e0e9f1",
    "A blue spiral-bound notebook with a label on the front cover.",
  ],
  [
    "Maroon folding umbrella",
    1,
    7,
    "umbrella",
    "#efe1e7",
    "A compact maroon umbrella with a curved handle.",
  ],
  [
    "White USB-C charger",
    3,
    1,
    "charger",
    "#e9eded",
    "A white charging adapter and USB-C cable, found near the library outlets.",
  ],
];
function seed() {
  return {
    version: 1,
    removed_user_ids: [],
    user: { ...user },
    items: rows.map((r, i) => ({
      item_id: i + 1,
      title: r[0],
      category_id: r[1],
      location_id: r[2],
      category_name: categories[r[1] - 1].name,
      location_found: locations[r[2] - 1].name,
      illustration: r[3],
      color: r[4],
      description: r[5],
      date_found: `2026-12-0${6 - (i % 3)}`,
      time_found: "13:30:00",
      status: "unclaimed",
      images: [{ url: `assets/${r[3]}.svg` }],
    })),
    claims: [
      {
        claim_id: 1,
        claim_code: "CLM-DEMO001",
        user_id: 1,
        item_id: 6,
        item_title: "Blue spiral notebook",
        status: "approved",
        created_at: "2026-12-05",
        full_name: user.full_name,
        student_number: user.student_number,
        evidence: [
          {
            question_id: 4,
            question: "List any unique identifiers.",
            answer: "My initials AS are written inside the front cover.",
            images: [],
          },
        ],
        images: [],
      },
      {
        claim_id: 2,
        claim_code: "CLM-DEMO002",
        user_id: 2,
        item_id: 2,
        item_title: "Brown leather wallet",
        status: "pending",
        created_at: "2026-12-06",
        full_name: "Jamie Reyes",
        student_number: "2024-00002-MN-0",
        evidence: [
          {
            question_id: 2,
            question: "Describe its physical characteristics.",
            answer:
              "Brown leather, brass snap, and a small scratch on the lower left corner.",
            images: [],
          },
        ],
        images: [],
      },
    ],
    reports: [
      {
        lost_report_id: 1,
        report_code: "LR-DEMO001",
        user_id: 1,
        title: "My green bottle",
        description: "Sage green bottle with a white sticker",
        category_id: 1,
        location_id: 1,
        date_lost: "2026-12-04",
        time_lost: "12:00",
        status: "active",
        images: [],
      },
    ],
    notifications: [
      {
        notification_id: 1,
        user_id: 1,
        description:
          "Your notebook claim is approved. Bring your student ID and claim reference to the campus desk.",
        status: "unread",
        created_at: "2026-12-06",
      },
      {
        notification_id: 2,
        user_id: 1,
        description:
          "There may be a match for your green bottle. Check My lost reports to review it.",
        status: "unread",
        created_at: "2026-12-05",
      },
    ],
    registrations: [
      {
        user_id: 2,
        full_name: "Jamie Reyes",
        student_number: "2024-00002-MN-0",
        email: "jamie@example.test",
        registration_status: "pending",
        student_id_image: null,
      },
    ],
  };
}
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (
      d?.version === 1 &&
      ["items", "claims", "reports", "notifications", "registrations"].every(
        (k) => Array.isArray(d[k]),
      ) &&
      d.user
    )
      return d;
  } catch {}
  return seed();
}
let db = load();
let sessions = {};
try {
  sessions = JSON.parse(sessionStorage.getItem(SESSION)) || {};
} catch {}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
    sessionStorage.setItem(SESSION, JSON.stringify(sessions));
  } catch {
    throw new Error(
      "Browser storage is full or unavailable. Your changes could not be saved.",
    );
  }
};
const fail = (message, status = 400) => {
  const e = new Error(message);
  e.status = status;
  throw e;
};
const find = (list, key, id) =>
  list.find((x) => Number(x[key]) === Number(id)) ||
  fail("This record was not found.", 404);
const nextId = (list, key) =>
  Math.max(0, ...list.map((x) => Number(x[key]))) + 1;
const clone = (x) => structuredClone(x);
const isRemovedUser = (id) =>
  (db.removed_user_ids || []).some((x) => Number(x) === Number(id));
const studentRecords = () => {
  const merged = [db.user, ...db.registrations];
  return merged
    .filter(
      (record, index) =>
        merged.findIndex((x) => x.user_id === record.user_id) === index,
    )
    .filter((record) => !isRemovedUser(record.user_id))
    .map((record) => ({
      user_id: record.user_id,
      full_name: record.full_name,
      student_number: record.student_number,
      email: record.email || "",
      phone_number: record.phone_number || "",
      default_contact_pref: record.default_contact_pref || "email",
      registration_status: record.registration_status || "approved",
      created_at: record.created_at || "2026-12-01T09:00:00+08:00",
      student_id_image: record.student_id_image || null,
    }));
};
const uploadedPhotos = new Map();
const withPhoto = (item) => ({
  ...item,
  images: uploadedPhotos.has(item.item_id)
    ? uploadedPhotos.get(item.item_id)
    : item.images,
});
export const demoHighlights = () =>
  clone(
    db.items
      .filter((x) => x.status === "unclaimed")
      .slice(0, 4)
      .map(withPhoto),
  );
const stamp = () => new Date().toISOString().slice(0, 10);
function notify(text) {
  db.notifications.unshift({
    notification_id: nextId(db.notifications, "notification_id"),
    user_id: 1,
    description: text,
    status: "unread",
    created_at: stamp(),
  });
}
export async function demoRequest(path, { method = "GET", body } = {}) {
  await new Promise((resolve) => setTimeout(resolve, 180));
  const data =
    body instanceof FormData ? Object.fromEntries(body.entries()) : body || {};
  const [scope, ...parts] = path.split("/");
  const route = parts.join("/");
  let match;
  if (route === "auth/login") {
    if (data.password !== "Demo123!")
      fail("The sign-in details are incorrect. Try again.", 401);
    if (scope === "admin") {
      if (!["staff", "reviewer", "superadmin"].includes(data.name))
        fail("Use the demo staff name and password.", 401);
      sessions.admin = {
        admin_id:
          data.name === "superadmin" ? 1 : data.name === "reviewer" ? 3 : 2,
        name:
          data.name === "superadmin"
            ? "Super Administrator"
            : data.name === "reviewer"
              ? "Account reviewer"
              : "Campus staff",
        role:
          data.name === "superadmin"
            ? "super_admin"
            : data.name === "reviewer"
              ? "ac_reviewer"
              : "admin",
      };
      save();
      return { admin: clone(sessions.admin) };
    }
    if (isRemovedUser(db.user.user_id))
      fail("The sign-in details are incorrect. Try again.", 401);
    if (
      ![
        user.email,
        user.student_number,
        db.user.email,
        db.user.student_number,
      ].includes(data.identifier)
    )
      fail("The sign-in details are incorrect. Try again.", 401);
    sessions.student = true;
    save();
    return { user: clone(db.user) };
  }
  if (route === "auth/logout") {
    delete sessions[scope === "admin" ? "admin" : "student"];
    save();
    return { message: "Signed out." };
  }
  if (scope === "public" && route === "auth/register") {
    if (
      db.registrations.some((x) => x.student_number === data.student_number) ||
      data.student_number === db.user.student_number
    )
      fail(
        "That student number is already registered or awaiting review.",
        409,
      );
    db.registrations.push({
      user_id: nextId(db.registrations, "user_id"),
      full_name: data.full_name,
      student_number: data.student_number,
      email: data.email,
      phone_number: data.phone_number,
      registration_status: "pending",
      student_id_image: null,
    });
    save();
    return { message: "Registration submitted for review." };
  }
  if (route === "auth/forgot-password")
    return {
      message:
        "If an approved account matches, a reset code would be sent to the email address or mobile number saved on that account. Demo mode does not send email or SMS.",
    };
  if (route === "auth/reset-password")
    fail(
      "Demo mode does not issue reset codes. Use Demo123! for the sample account.",
    );
  // Do not silently turn a failed live request into demo success. Demo is explicit.
  if (scope === "public" && !sessions.student)
    fail("Sign in with an approved student account to continue.", 401);
  if (scope === "admin" && !sessions.admin)
    fail("Staff sign-in is required.", 401);
  if (
    scope === "admin" &&
    sessions.admin.role === "ac_reviewer" &&
    !/^(auth\/me|registration-requests|users)/.test(route)
  )
    fail("Your account reviewer role cannot access this workspace.", 403);
  if (route === "auth/me") {
    if (scope === "public" && isRemovedUser(db.user.user_id)) {
      delete sessions.student;
      save();
      fail("Sign in with an approved student account to continue.", 401);
    }
    return clone(scope === "admin" ? sessions.admin : db.user);
  }
  if (scope === "admin" && /^(admins)(\/|$)/.test(route)) {
    if (sessions.admin.role !== "super_admin")
      fail(
        "Only a Super Administrator can manage administrator accounts.",
        403,
      );
    db.admins ||= [
      {
        admin_id: 1,
        name: "Super Administrator",
        role: "super_admin",
        created_at: "2026-12-01T09:00:00+08:00",
      },
      {
        admin_id: 2,
        name: "Campus staff",
        role: "admin",
        created_at: "2026-12-02T09:00:00+08:00",
      },
      {
        admin_id: 3,
        name: "Account reviewer",
        role: "ac_reviewer",
        created_at: "2026-12-03T09:00:00+08:00",
      },
    ];
    if (route === "admins" && method === "GET") return clone(db.admins);
    if (
      (route === "admins/add" && method === "POST") ||
      (/^admins\/update\/\d+$/.test(route) && method === "PATCH")
    ) {
      const creating = method === "POST";
      const record = creating
        ? null
        : db.admins.find((x) => String(x.admin_id) === parts[parts.length - 1]);
      if (!creating && !record) fail("Administrator not found.", 404);
      if ((creating || "name" in data) && !String(data.name || "").trim())
        fail("A staff name is required.");
      if (
        data.name &&
        db.admins.some((x) => x.name === data.name.trim() && x !== record)
      )
        fail("An administrator with that name already exists.", 409);
      if (
        (creating || "password" in data) &&
        String(data.password || "").length < 8
      )
        fail("The password must be at least 8 characters.");
      if (
        (creating || "role" in data) &&
        !["admin", "ac_reviewer", "super_admin"].includes(data.role)
      )
        fail("Choose a valid administrator role.");
      if (
        record &&
        data.role &&
        data.role !== "super_admin" &&
        record.role === "super_admin"
      ) {
        if (record.admin_id === sessions.admin.admin_id)
          fail("You cannot remove your own Super Admin role.");
        if (db.admins.filter((x) => x.role === "super_admin").length <= 1)
          fail("At least one Super Admin account must remain.");
      }
      const saved = creating
        ? { admin_id: nextId(db.admins, "admin_id"), created_at: stamp() }
        : record;
      if ("name" in data) saved.name = data.name.trim();
      if ("role" in data) saved.role = data.role;
      // Demo credentials are never persisted; supplied demo logins remain available.
      if (creating) db.admins.push(saved);
      if (saved.admin_id === sessions.admin.admin_id)
        sessions.admin.name = saved.name;
      save();
      return { message: "Demo administrator saved.", admin: clone(saved) };
    }
    if (/^admins\/\d+$/.test(route) && method === "DELETE") {
      const record = db.admins.find((x) => String(x.admin_id) === parts[1]);
      if (!record) fail("Administrator not found.", 404);
      if (record.admin_id === sessions.admin.admin_id)
        fail("You cannot delete your own administrator account.");
      if (
        record.role === "super_admin" &&
        db.admins.filter((x) => x.role === "super_admin").length <= 1
      )
        fail("At least one Super Admin account must remain.");
      db.admins = db.admins.filter((x) => x !== record);
      save();
      return { message: "Demo administrator deleted." };
    }
    fail("Administrator action is not supported.", 404);
  }
  if (scope === "admin" && route === "settings") {
    if (sessions.admin.role !== "super_admin")
      fail("Only a Super Administrator can manage settings.", 403);
    db.settings ||= [
      { key: "textbee_api_key", value: null, is_set: false, source: "unset" },
      {
        key: "textbee_base_url",
        value: "https://api.textbee.dev",
        is_set: true,
        source: "environment",
      },
      {
        key: "emailjs_base_url",
        value: "https://api.emailjs.com",
        is_set: true,
        source: "environment",
      },
      {
        key: "emailjs_service_id",
        value: "service_campus_demo",
        is_set: true,
        source: "database",
      },
      {
        key: "emailjs_template_id",
        value: "template_recovery_demo",
        is_set: true,
        source: "database",
      },
      {
        key: "emailjs_public_key",
        value: "********",
        is_set: true,
        source: "environment",
      },
    ];
    if (method === "GET") return clone(db.settings);
    if (method === "PATCH") {
      const settings = data.settings || data;
      if (!Object.keys(settings).length) fail("No settings provided.");
      for (const [key, value] of Object.entries(settings)) {
        const row = db.settings.find((setting) => setting.key === key);
        if (!row) fail("Unexpected setting key: " + key);
        if (value !== null && typeof value !== "string")
          fail("Setting values must be strings or null.");
      }
      for (const [key, value] of Object.entries(settings)) {
        const row = db.settings.find((setting) => setting.key === key);
        const secret = ["textbee_api_key", "emailjs_public_key"].includes(key);
        row.is_set = value !== null && value !== "";
        // Persist only a fixed mask for demo credentials, never entered key material.
        row.value = row.is_set ? (secret ? "********" : value) : null;
        row.source = "database";
        row.updated_at = new Date().toISOString();
        row.updated_by = sessions.admin.admin_id;
      }
      save();
      return { message: "Demo settings saved. No provider was contacted." };
    }
    fail("This settings action is not available.", 405);
  }
  if (route === "auth/profile" && method === "PATCH") {
    Object.assign(
      db.user,
      Object.fromEntries(
        Object.entries(data).filter(([k]) =>
          [
            "full_name",
            "student_number",
            "email",
            "phone_number",
            "default_contact_pref",
          ].includes(k),
        ),
      ),
    );
    save();
    return { user: clone(db.user) };
  }
  if (route === "categories") return clone(categories);
  if (route === "locations") return clone(locations);
  if (route === "items")
    return clone(
      (scope === "admin"
        ? db.items
        : db.items.filter((x) => x.status === "unclaimed")
      ).map(withPhoto),
    );
  if (route === "dashboard")
    return {
      pending_claims: db.claims.filter((x) => x.status === "pending").length,
      unclaimed_items: db.items.filter((x) => x.status === "unclaimed").length,
      pending_registrations: db.registrations.filter(
        (x) => x.registration_status === "pending",
      ).length,
      active_lost_reports: db.reports.filter((x) => x.status === "active")
        .length,
    };
  if (
    route === "items/add" ||
    (match = route.match(/^items\/update\/(\d+)$/))
  ) {
    const editing = !!match;
    const item = editing
      ? find(db.items, "item_id", match[1])
      : {
          item_id: nextId(db.items, "item_id"),
          images: [],
          status: "unclaimed",
        };
    const existingImages = item.images || [];
    Object.assign(
      item,
      Object.fromEntries(
        Object.entries(data).filter(
          ([key, value]) =>
            !key.startsWith("images") && !(value instanceof File),
        ),
      ),
      {
        category_id: Number(data.category_id),
        location_id: Number(data.location_id),
      },
    );
    item.images = existingImages;
    item.category_name =
      categories.find((x) => x.category_id === item.category_id)?.name || "";
    item.location_found =
      locations.find((x) => x.location_id === item.location_id)?.name || "";
    const files =
      body instanceof FormData
        ? [...body.values()].filter(
            (value) => value instanceof File && value.size,
          )
        : [];
    if (files.length)
      uploadedPhotos.set(
        item.item_id,
        files.map((file) => ({ url: URL.createObjectURL(file) })),
      );
    if (!editing) db.items.unshift(item);
    save();
    return { message: "Item saved." };
  }
  if ((match = route.match(/^items\/(\d+)\/images$/)) && method === "POST")
    return {
      message: "Demo image selected. Uploaded image bytes are not stored.",
    };
  if ((match = route.match(/^items\/(\d+)$/)))
    return clone(find(db.items, "item_id", match[1]));
  if (route === "claims/evidence-questions") return clone(questions);
  if (route === "claims")
    return clone(
      scope === "admin" ? db.claims : db.claims.filter((x) => x.user_id === 1),
    );
  if (route === "claims/add") {
    const item = find(db.items, "item_id", data.item_id);
    if (item.status !== "unclaimed")
      fail("This item is no longer available to claim.");
    if (
      db.claims.some(
        (x) =>
          x.user_id === 1 &&
          x.item_id === item.item_id &&
          x.status === "pending",
      )
    )
      fail("You already have a pending claim for this item.", 409);
    const id = nextId(db.claims, "claim_id");
    const evidence = JSON.parse(data.evidence || "[]").map((x) => ({
      ...x,
      question: questions.find((q) => q.question_id === x.question_id)?.label,
      images: [],
    }));
    if (!evidence.length) fail("Provide an ownership detail to continue.");
    const claim = {
      claim_id: id,
      claim_code: `CLM-DEMO${String(id).padStart(3, "0")}`,
      user_id: 1,
      item_id: item.item_id,
      item_title: item.title,
      status: "pending",
      created_at: stamp(),
      evidence,
      full_name: db.user.full_name,
      student_number: db.user.student_number,
      images: [],
    };
    db.claims.unshift(claim);
    notify(`Your claim for ${item.title} is under review.`);
    save();
    return { claim: clone(claim), claim_code: claim.claim_code };
  }
  if ((match = route.match(/^claims\/update\/(\d+)$/))) {
    const claim = find(db.claims, "claim_id", match[1]);
    claim.status = data.status;
    if (data.status === "approved")
      find(db.items, "item_id", claim.item_id).status = "claimed";
    if (claim.user_id === 1)
      notify(`Your claim for ${claim.item_title} is ${data.status}.`);
    save();
    return { message: "Claim reviewed." };
  }
  if ((match = route.match(/^claims\/(\d+)$/))) {
    const c = find(db.claims, "claim_id", match[1]);
    if (scope === "public" && c.user_id !== 1)
      fail("This claim was not found.", 404);
    return clone(c);
  }
  if (route === "lost-reports")
    return clone(
      scope === "admin"
        ? db.reports
        : db.reports.filter((x) => x.user_id === 1),
    );
  if (route === "lost-reports/add") {
    const id = nextId(db.reports, "lost_report_id");
    const report = {
      ...data,
      lost_report_id: id,
      report_code: `LR-DEMO${String(id).padStart(3, "0")}`,
      user_id: 1,
      status: "active",
      category_id: Number(data.category_id),
      location_id: Number(data.location_id),
      images: [],
    };
    db.reports.unshift(report);
    save();
    return { lost_report: clone(report), report_code: report.report_code };
  }
  if ((match = route.match(/^lost-reports\/(\d+)\/cancel$/))) {
    const r = find(db.reports, "lost_report_id", match[1]);
    if (r.user_id !== 1) fail("Report not found.", 404);
    r.status = "cancelled";
    save();
    return { message: "Report cancelled." };
  }
  if (
    (match = route.match(/^lost-reports\/(\d+)\/matches\/(\d+)$/)) &&
    method === "DELETE"
  ) {
    const report = find(db.reports, "lost_report_id", match[1]);
    if (report.user_id !== 1) fail("Report not found.", 404);
    const matchId = Number(match[2]);
    report.dismissed_match_ids ||= [];
    const candidate = db.items.find(
      (item) =>
        item.item_id === matchId &&
        item.status === "unclaimed" &&
        item.category_id === Number(report.category_id),
    );
    if (!candidate || report.dismissed_match_ids.includes(matchId))
      fail("Potential match not found.", 404);
    report.dismissed_match_ids.push(matchId);
    save();
    return { message: "Potential match removed successfully." };
  }
  if ((match = route.match(/^lost-reports\/(\d+)\/matches$/))) {
    const r = find(db.reports, "lost_report_id", match[1]);
    if (r.user_id !== 1) fail("Report not found.", 404);
    return r.status === "active"
      ? clone(
          db.items
            .filter(
              (x) =>
                x.status === "unclaimed" &&
                x.category_id === Number(r.category_id) &&
                !(r.dismissed_match_ids || []).includes(x.item_id),
            )
            .map((x) => ({ ...x, match_id: x.item_id, semantic_score: 0.82 })),
        )
      : [];
  }
  if ((match = route.match(/^lost-reports\/(\d+)$/))) {
    const r = find(db.reports, "lost_report_id", match[1]);
    if (scope === "public" && r.user_id !== 1) fail("Report not found.", 404);
    return clone(r);
  }
  if (route === "notifications/unread-count")
    return {
      unread: db.notifications.filter(
        (x) => x.user_id === 1 && x.status === "unread",
      ).length,
    };
  if (route === "notifications")
    return clone(db.notifications.filter((x) => x.user_id === 1));
  if (route === "notifications/read-all") {
    db.notifications
      .filter((x) => x.user_id === 1)
      .forEach((x) => (x.status = "read"));
    save();
    return { message: "All notifications marked as read." };
  }
  if ((match = route.match(/^notifications\/read\/(\d+)$/))) {
    find(db.notifications, "notification_id", match[1]).status = "read";
    save();
    return { message: "Notification marked as read." };
  }
  if (route === "registration-requests")
    return clone(
      db.registrations.filter((x) => x.registration_status === "pending"),
    );
  if (
    (match = route.match(/^registration-requests\/(approve|reject)\/(\d+)$/))
  ) {
    find(db.registrations, "user_id", match[2]).registration_status =
      match[1] === "approve" ? "approved" : "rejected";
    save();
    return { message: "Registration reviewed." };
  }
  if (route === "users" && method === "GET") return clone(studentRecords());
  if ((match = route.match(/^users\/(\d+)$/))) {
    const userId = Number(match[1]);
    if (method === "DELETE") {
      if (sessions.admin.role !== "super_admin")
        fail("Only a Super Administrator can delete student accounts.", 403);
      const record = studentRecords().find((x) => x.user_id === userId);
      if (!record) fail("Student account not found.", 404);
      db.registrations = db.registrations.filter((x) => x.user_id !== userId);
      db.claims = db.claims.filter((x) => x.user_id !== userId);
      db.reports = db.reports.filter((x) => x.user_id !== userId);
      db.notifications = db.notifications.filter((x) => x.user_id !== userId);
      if (userId === db.user.user_id) {
        db.removed_user_ids ||= [];
        if (!db.removed_user_ids.includes(userId))
          db.removed_user_ids.push(userId);
        delete sessions.student;
      }
      save();
      return { message: "Student account deleted successfully." };
    }
    const record = studentRecords().find((x) => x.user_id === userId);
    if (!record) fail("Student account not found.", 404);
    return clone(record);
  }
  fail("This action is not available in the front-end demo.", 404);
}
export function resetDemo() {
  localStorage.removeItem(KEY);
  sessionStorage.removeItem(SESSION);
  location.href = location.pathname + "?demo=1#home";
  location.reload();
}
