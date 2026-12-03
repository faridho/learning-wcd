export const MOCK_API_PRELUDE = `
(function() {
  const MOCK_DB = {
    items: [
      { id: 1, name: "Mechanical Keyboard", price: 120 },
      { id: 2, name: "USB-C Hub", price: 45 }
    ],
    posts: [
      { id: 1, title: "Intro to HTTP & JSON" },
      { id: 2, title: "Mastering Fetch API" }
    ],
    users: [
      { id: 1, name: "Nina Dev", role: "editor" },
      { id: 2, name: "Ada Lovelace", role: "admin" },
      { id: 3, name: "Alan Turing", role: "architect" }
    ]
  };

  function makeResponse(status, statusText, bodyObj) {
    const jsonStr = bodyObj === null ? "" : JSON.stringify(bodyObj);
    return new Response(jsonStr, {
      status: status,
      statusText: statusText,
      headers: { "Content-Type": "application/json" }
    });
  }

  const origFetch = window.fetch.bind(window);
  window.fetch = function(input, init) {
    const url = typeof input === "string" ? input : (input && input.url) || "";
    const method = ((init && init.method) || "GET").toUpperCase();
    const signal = init && init.signal;

    if (url.startsWith("/api/") || url.startsWith("https://api.example.com/")) {
      const path = url.replace("https://api.example.com", "");
      return new Promise((resolve, reject) => {
        if (signal && signal.aborted) {
          return reject(new DOMException("The operation was aborted.", "AbortError"));
        }
        const delay = path === "/api/slow" ? 1500 : 120;
        const timer = setTimeout(() => {
          if (path === "/api/missing") {
            return resolve(makeResponse(404, "Not Found", { error: "Resource not found" }));
          }
          if (path === "/api/slow") {
            return resolve(makeResponse(200, "OK", { status: "completed slowly" }));
          }
          if (path === "/api/items") {
            return resolve(makeResponse(200, "OK", MOCK_DB.items));
          }
          if (path === "/api/posts") {
            return resolve(makeResponse(200, "OK", MOCK_DB.posts));
          }
          if (path === "/api/users" && method === "GET") {
            return resolve(makeResponse(200, "OK", MOCK_DB.users));
          }
          if (path.startsWith("/api/users/") && method === "GET") {
            const id = Number(path.split("/").pop());
            const user = MOCK_DB.users.find(u => u.id === id) || MOCK_DB.users[0];
            return resolve(makeResponse(200, "OK", user));
          }
          if (path === "/api/users" && method === "POST") {
            const parsed = init && init.body ? JSON.parse(init.body) : {};
            return resolve(makeResponse(201, "Created", { id: 409, ...parsed, created: true }));
          }
          if (path === "/api/orders" && method === "POST") {
            const parsed = init && init.body ? JSON.parse(init.body) : {};
            return resolve(makeResponse(201, "Created", { orderId: "ORD-901", ...parsed, status: "confirmed" }));
          }
          if (path.startsWith("/api/items/") && method === "DELETE") {
            return resolve(new Response(null, { status: 204, statusText: "No Content" }));
          }
          resolve(makeResponse(200, "OK", { ok: true, method, path }));
        }, delay);

        if (signal) {
          signal.addEventListener("abort", () => {
            clearTimeout(timer);
            reject(new DOMException("The operation was aborted.", "AbortError"));
          }, { once: true });
        }
      });
    }
    return origFetch(input, init);
  };

  const OrigXHR = window.XMLHttpRequest;
  window.XMLHttpRequest = function() {
    const xhr = new OrigXHR();
    let _method = "GET";
    let _url = "";
    const origOpen = xhr.open.bind(xhr);
    const origSend = xhr.send.bind(xhr);
    const origSetHeader = xhr.setRequestHeader.bind(xhr);
    xhr.open = function(method, url, asyncFlag) {
      _method = method.toUpperCase();
      _url = url;
      if (!url.startsWith("/api/")) {
        return origOpen(method, url, asyncFlag !== false);
      }
    };
    xhr.setRequestHeader = function(k, v) {
      if (!_url.startsWith("/api/")) return origSetHeader(k, v);
    };
    xhr.send = function(body) {
      if (!_url.startsWith("/api/")) return origSend(body);
      setTimeout(() => {
        let resp = { ok: true };
        let status = 200;
        if (_url === "/api/posts") resp = MOCK_DB.posts;
        else if (_url === "/api/login" && _method === "POST") {
          status = 201;
          const parsed = body ? JSON.parse(body) : {};
          resp = { token: "eyJhbGciOi...", ...parsed, authenticated: true };
        }
        Object.defineProperty(xhr, "readyState", { value: 4, configurable: true });
        Object.defineProperty(xhr, "status", { value: status, configurable: true });
        Object.defineProperty(xhr, "responseText", { value: JSON.stringify(resp), configurable: true });
        if (typeof xhr.onreadystatechange === "function") xhr.onreadystatechange();
        if (typeof xhr.onload === "function") xhr.onload();
      }, 100);
    };
    return xhr;
  };
})();
`;

export const FETCH_JSON_MODULES = [
  {
    id: 'mod-01',
    moduleNum: 'MODULE 01',
    title: 'HTTP Request & Response',
    subtitle: 'Client-server communication, HTTP lifecycle, verbs, status codes, headers, and statelessness.',
    visualBlocks: [
      {
        type: 'workflow',
        heading: 'The HTTP Request Lifecycle',
        items: [
          { step: '01', title: 'DNS Resolution', desc: 'Domain translates into server IP.' },
          { step: '02', title: 'TCP & TLS', desc: 'Encrypted socket tunnel opens.' },
          { step: '03', title: 'HTTP Request', desc: 'Client transmits method and headers.' },
          { step: '04', title: 'HTTP Response', desc: 'Server returns status and JSON.' }
        ]
      },
      {
        type: 'cards',
        heading: 'Core HTTP Request Methods & GET vs. POST',
        items: [
          { title: 'GET', desc: 'Retrieves existing server resources. Appended to URL query string; cached automatically; read-only.', accent: 'blue' },
          { title: 'POST', desc: 'Creates new database records. Enclosed in HTTP body; handles large JSON payloads; modifies server state.', accent: 'green' },
          { title: 'PUT / PATCH', desc: 'Updates existing resource fields (PUT replaces full record; PATCH updates specified fields).', accent: 'amber' },
          { title: 'DELETE', desc: 'Removes targeted server records.', accent: 'rose' }
        ]
      },
      {
        type: 'table',
        heading: 'Essential HTTP Status Codes (2xx, 3xx, 4xx, 5xx)',
        headers: ['Code', 'Status Text', 'API Meaning'],
        rows: [
          ['200', 'OK', 'Standard successful GET or PUT response'],
          ['201', 'Created', 'New resource generated via POST'],
          ['400', 'Bad Request', 'Malformed JSON or validation failure'],
          ['401', 'Unauthorized', 'Missing or expired authentication token'],
          ['404', 'Not Found', 'Requested endpoint or record absent'],
          ['500', 'Internal Server Error', 'Unhandled backend exception occurred']
        ]
      }
    ],
    conceptTitle: 'Critical HTTP Headers & Stateless Design',
    conceptPoints: [
      'Headers: Content-Type (application/json), Accept, Authorization (Bearer JWT), Cache-Control.',
      'HTTP is Strictly Stateless: 0 bytes of client session memory retained by HTTP between separate requests.'
    ],
    hasDomPreview: false,
    initialJs: `// Simulasi Anatomy of an HTTP Request & Response (POST /api/users)
async function createUser() {
  const res = await fetch("/api/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer eyJhbGci..."
    },
    body: JSON.stringify({ username: "nina_dev", role: "editor" })
  });

  console.log("HTTP Status:", res.status, res.statusText);
  const data = await res.json();
  console.log("Response Body:", data);
}

createUser();`
  },
  {
    id: 'mod-02',
    moduleNum: 'MODULE 02',
    title: 'JSON Data Interchange',
    subtitle: 'ECMA-404 standard, strict syntax rules, JSON.stringify(), JSON.parse(), and debugging errors.',
    visualBlocks: [
      {
        type: 'cards',
        heading: 'Strict JSON Syntax Rules & Valid Value Types',
        items: [
          { title: 'Double Quotes', desc: 'Mandatory around all property keys and strings (no single quotes).', accent: 'blue' },
          { title: 'No Trailing Commas & Comments', desc: 'Final item must omit comma; pure data format without inline notes.', accent: 'amber' },
          { title: 'Valid Value Types', desc: 'Scalar Primitives (string, number, boolean, null), Nested Objects, Ordered Arrays.', accent: 'blue' }
        ]
      },
      {
        type: 'cards',
        heading: 'JSON.stringify() vs. JSON.parse()',
        items: [
          { title: 'JSON.stringify(obj)', desc: 'Converts JS objects into wire-ready strings for POST/PUT bodies. Strips functions and undefined.', accent: 'blue' },
          { title: 'JSON.parse(str)', desc: 'Accepts raw UTF-8 JSON text and returns live JS data structures. Throws SyntaxError on invalid text.', accent: 'amber' }
        ]
      },
      {
        type: 'bars',
        heading: 'Payload Size: JSON vs. XML',
        items: [
          { label: 'JSON Payload', value: '142 Bytes', percent: 45, color: 'bg-blue-600' },
          { label: 'Equivalent XML Payload', value: '318 Bytes', percent: 95, color: 'bg-orange-500' }
        ]
      }
    ],
    conceptTitle: 'Common JSON Parsing Errors',
    conceptPoints: [
      'Single quotes (\'key\') or unquoted keys break strict JSON parsers.',
      'Parsing a 500 HTML error page triggers: SyntaxError: Unexpected token <.'
    ],
    hasDomPreview: false,
    initialJs: `// 1. Outgoing Data: Serializing with JSON.stringify()
const payload = { item: "Keyboard", qty: 2, helper: () => {} };
const jsonStr = JSON.stringify(payload);
console.log("Serialized JSON:", jsonStr); // helper function otomatis dihapus

// 2. Incoming Data: Deserializing with JSON.parse()
const raw = '{ "courseId": 104, "title": "Modern Web APIs", "published": true, "tags": ["http", "json", "fetch"], "instructor": null }';
const parsed = JSON.parse(raw);
console.log("Parsed title:", parsed.title, "| Tags:", parsed.tags);`,
    presets: [
      {
        label: 'stringify & parse',
        js: `const payload = { item: "Keyboard", qty: 2 };
const jsonStr = JSON.stringify(payload);
console.log("JSON String:", jsonStr);
const obj = JSON.parse(jsonStr);
console.log("Parsed Object:", obj);`
      },
      {
        label: 'Error: Single Quotes (SyntaxError)',
        js: `try {
  // Invalid JSON: menggunakan single quote
  JSON.parse("{ 'key': 'value' }");
} catch (err) {
  console.error(err.name + ":", err.message);
}`
      }
    ]
  },
  {
    id: 'mod-03',
    moduleNum: 'MODULE 03',
    title: 'AJAX & XMLHttpRequest',
    subtitle: 'Zero full-page reloads, synchronous vs asynchronous, XMLHttpRequest readyState, and limitations.',
    visualBlocks: [
      {
        type: 'cards',
        heading: 'Synchronous vs. AJAX Asynchronous',
        items: [
          { title: 'Traditional Synchronous', desc: 'Blocking UI until server replies; Full HTML reload; high latency.', accent: 'rose' },
          { title: 'AJAX Asynchronous', desc: 'Non-Blocking UI; Partial DOM update only; transfers compact JSON payloads.', accent: 'green' }
        ]
      },
      {
        type: 'workflow',
        heading: 'How AJAX Updates an HTML Page',
        items: [
          { step: 'STEP 1', title: 'DOM Event', desc: 'User clicks button or types input.' },
          { step: 'STEP 2', title: 'Async Request', desc: 'JavaScript dispatches HTTP call.' },
          { step: 'STEP 3', title: 'JSON Reply', desc: 'Server processes and sends data.' },
          { step: 'STEP 4', title: 'DOM Render', desc: 'Script updates specific HTML nodes.' }
        ]
      },
      {
        type: 'table',
        heading: 'XMLHttpRequest readyState Values',
        headers: ['Value', 'State Constant', 'Description'],
        rows: [
          ['0', 'UNSENT', 'Client instance created, open() not called'],
          ['1', 'OPENED', 'open() has been invoked with target URL'],
          ['2', 'HEADERS_RECEIVED', 'send() called, response headers available'],
          ['3', 'LOADING', 'Downloading response body chunks'],
          ['4', 'DONE', 'Operation complete and payload ready']
        ]
      }
    ],
    conceptTitle: 'Limitations of XMLHttpRequest',
    conceptPoints: [
      'Callback Nesting (pyramid code), Verbose Boilerplate, and No Stream Support (buffers entire payload).'
    ],
    hasDomPreview: false,
    initialJs: `// Classic API: AJAX with XMLHttpRequest (GET /api/posts)
const xhr = new XMLHttpRequest();
xhr.open("GET", "/api/posts", true);

xhr.onload = function () {
  if (xhr.status === 200) {
    const data = JSON.parse(xhr.responseText);
    console.log("XHR GET /api/posts:", data);
  }
};

xhr.send();`,
    presets: [
      {
        label: 'XHR GET /api/posts',
        js: `const xhr = new XMLHttpRequest();
xhr.open("GET", "/api/posts", true);
xhr.onload = function () {
  if (xhr.status === 200) {
    const data = JSON.parse(xhr.responseText);
    console.log("XHR GET:", data);
  }
};
xhr.send();`
      },
      {
        label: 'XHR POST JSON (/api/login)',
        js: `const xhr = new XMLHttpRequest();
xhr.open("POST", "/api/login");
xhr.setRequestHeader("Content-Type", "application/json");
xhr.onload = function () {
  console.log("Status:", xhr.status, "| Body:", JSON.parse(xhr.responseText));
};
const body = JSON.stringify({ user: "ali" });
xhr.send(body);`
      }
    ]
  },
  {
    id: 'mod-04',
    moduleNum: 'MODULE 04',
    title: 'The Modern Fetch API',
    subtitle: 'Promises, async/await, response.ok, AbortController, FormData submission, and DOM rendering.',
    visualBlocks: [
      {
        type: 'workflow',
        heading: 'Two-Stage Promise Resolution',
        items: [
          { step: 'STAGE 01', title: 'Headers Arrive', desc: 'fetch() resolves with Response object.' },
          { step: 'STAGE 02', title: 'Stream Parsed', desc: 'response.json() reads body stream.' },
          { step: 'STAGE 03', title: 'Data Ready', desc: 'Second promise yields JS object.' }
        ]
      },
      {
        type: 'table',
        heading: 'Response Stream Parser Methods',
        headers: ['Method', 'Resolved Output', 'Common Use Case'],
        rows: [
          ['response.json()', 'Parsed JS Object / Array', 'REST API data consumption'],
          ['response.text()', 'UTF-8 String', 'HTML partials, CSV, plain logs'],
          ['response.blob()', 'Binary Large Object', 'Images, PDFs, downloadable files'],
          ['response.formData()', 'FormData Instance', 'Multipart form submissions']
        ]
      },
      {
        type: 'cards',
        heading: 'Network Failure vs. HTTP Status Error',
        items: [
          { title: 'Network Failure', desc: 'Offline device, DNS failure, or CORS block. Rejects fetch() promise with TypeError (no HTTP status).', accent: 'rose' },
          { title: 'HTTP Status Error', desc: 'Server returned 400, 401, 404, or 500. Resolves fetch() with response.ok = false. Guard with if (!res.ok) throw!', accent: 'amber' }
        ]
      }
    ],
    conceptTitle: 'Coba Pola Fetch API di Playground',
    conceptPoints: [
      'Gunakan Skenario Cepat untuk mencoba: Async/Await GET, Fetch POST JSON, response.ok Guard (404), AbortController Timeout, FormData Submit, dan Rendering JSON ke HTML!'
    ],
    hasDomPreview: true,
    initialHtml: `<div style="font-family: sans-serif;">
  <button id="loadBtn" style="padding: 7px 14px; background: #2563eb; color: #fff; border: none; border-radius: 6px; font-weight: 600; cursor: pointer;">Load Users (Fetch)</button>
  <ul id="users" style="margin: 10px 0 0 18px; padding: 0; font-size: 13px; color: #1e293b;"></ul>
</div>`,
    initialJs: `// Clean Async / Await + Rendering Fetched JSON into HTML
async function loadUsers() {
  const list = document.getElementById("users");
  list.innerHTML = "<li>Loading...</li>";

  const res = await fetch("/api/users");
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  const users = await res.json();

  list.innerHTML = "";
  users.forEach(u => {
    const li = document.createElement("li");
    li.textContent = \`\${u.name} (\${u.role})\`; // textContent mencegah XSS
    list.appendChild(li);
  });
  console.log("Rendered", users.length, "users ke DOM!");
}

document.getElementById("loadBtn").addEventListener("click", loadUsers);
loadUsers();`,
    presets: [
      {
        label: '1. Async/Await & DOM Render',
        html: `<button id="loadBtn" style="padding: 7px 14px; background: #2563eb; color: #fff; border: none; border-radius: 6px; font-weight: 600; cursor: pointer;">Load Users</button>
<ul id="users" style="margin: 10px 0 0 18px; padding: 0; font-size: 13px;"></ul>`,
        js: `async function loadUsers() {
  const list = document.getElementById("users");
  const res = await fetch("/api/users");
  const users = await res.json();
  list.innerHTML = "";
  users.forEach(u => {
    const li = document.createElement("li");
    li.textContent = \`\${u.name} (\${u.role})\`;
    list.appendChild(li);
  });
  console.log("Users loaded:", users);
}
document.getElementById("loadBtn").addEventListener("click", loadUsers);
loadUsers();`
      },
      {
        label: '2. Fetch POST JSON',
        html: `<p style="font-size:13px;color:#475569;">Mengirim order JSON ke <code>/api/orders</code>...</p>`,
        js: `async function createOrder() {
  const res = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sku: "KB-9", qty: 1 })
  });
  const data = await res.json();
  console.log("POST Status:", res.status, "| Created:", data);
}
createOrder();`
      },
      {
        label: '3. Check response.ok (404)',
        html: `<p style="font-size:13px;color:#475569;">Menguji endpoint <code>/api/missing</code> (HTTP 404)...</p>`,
        js: `async function fetchMissing() {
  try {
    const res = await fetch("/api/missing");
    console.log("res.ok:", res.ok, "| res.status:", res.status);
    if (!res.ok) {
      throw new Error(\`HTTP \${res.status}\`);
    }
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error("Caught error:", err.message);
  }
}
fetchMissing();`
      },
      {
        label: '4. AbortController Timeout',
        html: `<p style="font-size:13px;color:#475569;">Membatalkan request <code>/api/slow</code> setelah 300ms...</p>`,
        js: `async function fetchWithTimeout() {
  const controller = new AbortController();
  setTimeout(() => controller.abort(), 300);

  try {
    console.log("Fetching /api/slow...");
    const res = await fetch("/api/slow", { signal: controller.signal });
    console.log(await res.json());
  } catch (err) {
    console.error(err.name + ":", err.message);
  }
}
fetchWithTimeout();`
      },
      {
        label: '5. AJAX FormData Submit',
        html: `<form id="orderForm" style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
  <input name="sku" value="KB-9" style="padding:6px 10px; border:1px solid #cbd5e1; border-radius:6px; width:100px;" />
  <input name="qty" type="number" value="2" style="padding:6px 10px; border:1px solid #cbd5e1; border-radius:6px; width:70px;" />
  <button type="submit" style="padding:6px 14px; background:#059669; color:#fff; border:none; border-radius:6px; font-weight:600; cursor:pointer;">Send Order</button>
</form>
<p id="statusMsg" style="font-size:13px; color:#059669; margin-top:8px;"></p>`,
        js: `document.getElementById("orderForm").addEventListener("submit", async (e) => {
  e.preventDefault(); // 01. Intercept
  const payload = Object.fromEntries(new FormData(e.target)); // 02. Extract
  const res = await fetch("/api/orders", { // 03. Dispatch
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const result = await res.json();
  document.getElementById("statusMsg").textContent = "Confirmed: " + result.orderId;
  console.log("AJAX Form Response:", result);
});`
      }
    ]
  },
  {
    id: 'mod-05',
    moduleNum: 'MODULE 05',
    title: 'Security & Production Patterns',
    subtitle: 'CORS, XMLHttpRequest vs Fetch API, debouncing, API security essentials, and production checklist.',
    visualBlocks: [
      {
        type: 'cards',
        heading: 'XMLHttpRequest vs. Fetch API',
        items: [
          { title: 'XMLHttpRequest', desc: 'Pattern: Event-driven callbacks (onload). Upload Progress: Native upload tracking events. Role: Legacy maintenance only.', accent: 'amber' },
          { title: 'Fetch API', desc: 'Pattern: Native Promises and async/await. Streaming: ReadableStream chunk processing. Role: Modern web standard.', accent: 'blue' }
        ]
      },
      {
        type: 'bars',
        heading: 'Network Calls Saved via Debouncing',
        items: [
          { label: 'Unthrottled Keystroke Fetch', value: '100% Requests', percent: 100, color: 'bg-orange-500' },
          { label: '300ms Debounced Fetch', value: '32% Requests', percent: 32, color: 'bg-emerald-500' }
        ]
      },
      {
        type: 'cards',
        heading: 'API Security Essentials',
        items: [
          { title: 'Enforce HTTPS', desc: 'Encrypt all headers and payloads.', accent: 'blue' },
          { title: 'Prevent XSS', desc: 'Never inject raw JSON via innerHTML.', accent: 'green' },
          { title: 'Protect Secrets', desc: 'Keep private keys on backend servers.', accent: 'amber' },
          { title: 'Validate Inputs', desc: 'Verify JSON schema on server side.', accent: 'blue' }
        ]
      },
      {
        type: 'checklist',
        heading: 'Production Fetch Implementation Checklist',
        items: [
          { label: 'Status Verification', desc: 'Always check response.ok before parsing body.' },
          { label: 'Explicit Headers', desc: 'Set Content-Type: application/json on mutations.' },
          { label: 'UI Feedback', desc: 'Display loading spinners and clear error states.' },
          { label: 'Timeout Guards', desc: 'Attach AbortSignal to prevent infinite waits.' }
        ]
      }
    ],
    conceptTitle: 'Cross-Origin Resource Sharing (CORS) & Core Pillars',
    conceptPoints: [
      'Same-Origin Policy blocks cross-domain reads by default; server must return Access-Control-Allow-Origin (and handle Preflight OPTIONS).',
      'Core Architecture Pillars: HTTP (Transport Layer) + JSON (Data Payload) + Fetch (Async Bridge).'
    ],
    hasDomPreview: true,
    initialHtml: `<input id="searchBox" placeholder="Ketik untuk uji 300ms Debounced Fetch..." style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 13px;" />
<div id="searchStatus" style="margin-top: 8px; font-size: 12px; color: #475569;">Menunggu input...</div>`,
    initialJs: `// Simulasi 300ms Debounced Fetch untuk menghemat network requests
let debounceTimer;
const input = document.getElementById("searchBox");
const status = document.getElementById("searchStatus");

input.addEventListener("input", (e) => {
  const query = e.target.value.trim();
  clearTimeout(debounceTimer);
  status.textContent = "Mengetik... (menunggu jeda 300ms)";

  debounceTimer = setTimeout(async () => {
    if (!query) {
      status.textContent = "Menunggu input...";
      return;
    }
    const res = await fetch("/api/items");
    const items = await res.json();
    status.textContent = \`Fetched \${items.length} items untuk "\${query}"\`;
    console.log(\`[Debounced Fetch] query="\${query}" ->\`, items);
  }, 300);
});`
  }
];
