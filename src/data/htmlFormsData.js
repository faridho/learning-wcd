export const HTML_FORMS_PARTS = [
  {
    id: 'part-01',
    partNum: 'PART 01',
    title: 'Introduction to HTML Forms',
    subtitle: 'What forms are, why they exist, core purposes, and the HTTP submission workflow.',
    visualBlocks: [
      {
        type: 'cards',
        heading: 'Why Do HTML Forms Exist?',
        items: [
          { title: 'Two-Way Web', desc: 'Transforms static pages into interactive web applications.', accent: 'teal' },
          { title: 'Structured Data', desc: 'Packages user entries into clean key-value pairs.', accent: 'orange' },
          { title: 'Browser Standard', desc: 'Works natively across devices without extra plugins.', accent: 'teal' }
        ]
      },
      {
        type: 'checklist',
        heading: 'Core Purposes of HTML Forms',
        items: [
          { label: 'User Authentication', desc: 'Handles account login and new user registration.' },
          { label: 'Checkout & Orders', desc: 'Collects shipping addresses and payment details.' },
          { label: 'Search Queries', desc: 'Sends search keywords to query system databases.' },
          { label: 'Feedback & Uploads', desc: 'Gathers reviews, surveys, and user file uploads.' }
        ]
      },
      {
        type: 'workflow',
        heading: 'Form Submission Workflow',
        items: [
          { step: '01', title: 'Enter Data', desc: 'User fills out form input fields.' },
          { step: '02', title: 'Send HTTP', desc: 'Browser dispatches GET or POST request.' },
          { step: '03', title: 'Server Process', desc: 'Backend validates and stores records.' },
          { step: '04', title: 'Response', desc: 'Result page renders back to user.' }
        ]
      }
    ],
    conceptTitle: 'What Is an HTML Form?',
    conceptPoints: [
      'An HTML document container (<form>) used to collect user input data.',
      'Communication bridge between users and web servers holding text fields, choices, and submit buttons.'
    ],
    initialHtml: `<form action="/login" method="post">
  <label for="username">Username:</label><br>
  <input type="text" id="username" name="username" placeholder="Masukkan username"><br><br>
  <label for="pwd">Password:</label><br>
  <input type="password" id="pwd" name="pwd" placeholder="••••••••"><br><br>
  <input type="submit" value="Login">
</form>`
  },
  {
    id: 'part-02',
    partNum: 'PART 02',
    title: 'HTML Forms Fundamentals',
    subtitle: 'Basic <form> structure, <label> binding, text inputs, radio buttons, checkboxes, and name vs id.',
    visualBlocks: [
      {
        type: 'cards',
        heading: 'Role of name vs id Attributes in Forms',
        items: [
          {
            title: 'The name Attribute',
            desc: 'Payload Key: Required for input values to be submitted. Grouping: Links radio buttons into one mutually exclusive group.',
            accent: 'teal'
          },
          {
            title: 'The id Attribute',
            desc: 'Unique Identifier: Connects <label for="..."> with <input id="...">. DOM Hooks: Serves as selector for CSS and JavaScript.',
            accent: 'orange'
          }
        ]
      }
    ],
    conceptTitle: 'Binding <label> and <input>',
    conceptPoints: [
      'The <label> for attribute must match the <input> id attribute so clicking the label focuses the input.',
      'Radio buttons share the same name attribute for single choice; checkboxes allow multiple independent choices.'
    ],
    initialHtml: `<form action="/process.php">
  <label for="fullname">Full Name:</label><br>
  <input type="text" id="fullname" name="fullname" value="John Doe"><br><br>

  <label for="email">Email Address:</label><br>
  <input type="email" id="email" name="email" value="john@example.com"><br><br>

  <input type="submit" value="Submit">
</form>`,
    presets: [
      {
        label: 'Basic Structure & Label',
        html: `<form action="/process.php">
  <label for="fullname">Full Name:</label><br>
  <input type="text" id="fullname" name="fullname" value="John Doe"><br><br>
  <label for="email">Email Address:</label><br>
  <input type="email" id="email" name="email" value="john@example.com"><br><br>
  <input type="submit" value="Submit">
</form>`
      },
      {
        label: 'Single-Line Register',
        html: `<form>
  <label for="fname">First Name:</label>
  <input type="text" id="fname" name="fname" value="Jane">
  <label for="lname">Last Name:</label>
  <input type="text" id="lname" name="lname" value="Smith">
  <input type="submit" value="Register">
</form>`
      },
      {
        label: 'Radio Button (Single Choice)',
        html: `<form>
  <p style="margin-top:0;font-weight:600;">Choose Favorite Language:</p>
  <input type="radio" id="html" name="lang" value="HTML" checked>
  <label for="html">HTML</label><br>
  <input type="radio" id="css" name="lang" value="CSS">
  <label for="css">CSS</label><br><br>
  <input type="submit" value="Submit Choice">
</form>`
      },
      {
        label: 'Checkbox (Multiple Choices)',
        html: `<form>
  <p style="margin-top:0;font-weight:600;">Vehicles Owned:</p>
  <input type="checkbox" id="v1" name="v1" value="Bike" checked>
  <label for="v1">Bike</label><br>
  <input type="checkbox" id="v2" name="v2" value="Car" checked>
  <label for="v2">Car</label><br><br>
  <input type="submit" value="Submit Vehicles">
</form>`
      }
    ]
  },
  {
    id: 'part-03',
    partNum: 'PART 03',
    title: 'HTML Form Attributes',
    subtitle: 'action, method (GET vs POST), target, enctype, autocomplete, and novalidate.',
    visualBlocks: [
      {
        type: 'cards',
        heading: 'Comparing GET vs POST Methods',
        items: [
          {
            title: 'method="get"',
            desc: 'Data Location: Appended visibly to URL query string. Size Limit: ~2,048 chars max. Best Use: Bookmarkable search and filter forms.',
            accent: 'teal'
          },
          {
            title: 'method="post"',
            desc: 'Data Location: Sent inside HTTP request body. Size Limit: No practical length restrictions. Best Use: Passwords, sensitive info, file uploads.',
            accent: 'orange'
          }
        ]
      },
      {
        type: 'table',
        heading: 'Summary of HTML Form Attributes',
        headers: ['Attribute', 'Example Value', 'Primary Function'],
        rows: [
          ['action', '/login.php', 'Specifies destination URL for form data'],
          ['method', 'get / post', 'Defines HTTP transmission method'],
          ['enctype', 'multipart/form-data', 'Controls encoding for file uploads'],
          ['target', '_self / _blank', 'Sets where to display response'],
          ['novalidate', 'novalidate', 'Disables built-in browser validation']
        ]
      }
    ],
    conceptTitle: 'action, method, target, autocomplete & novalidate',
    conceptPoints: [
      'Klik Submit di preview untuk melihat simulasi HTTP Execution Result (Method, Action URL, dan Payload).',
      'autocomplete="on" menyarankan nilai sebelumnya; novalidate melewati validasi format browser.'
    ],
    initialHtml: `<form action="/save-data.php" method="post">
  <label for="city">City:</label><br>
  <input type="text" id="city" name="city" value="Jakarta"><br><br>
  <input type="submit" value="Send">
</form>`,
    presets: [
      {
        label: 'action & method="post"',
        html: `<form action="/save-data.php" method="post">
  <label>City:</label><br>
  <input type="text" name="city" value="Jakarta"><br><br>
  <input type="submit" value="Send">
</form>`
      },
      {
        label: 'method="get" & target="_blank"',
        html: `<form action="/results.php" method="get" target="_blank">
  <label>Search Query:</label><br>
  <input type="text" name="query" value="HTML Forms"><br><br>
  <input type="submit" value="Open in New Tab">
</form>`
      },
      {
        label: 'autocomplete & novalidate',
        html: `<form action="/submit.php" autocomplete="on" novalidate>
  <label>Email (novalidate aktif):</label><br>
  <input type="email" name="user_email" value="bukan-email-valid"><br><br>
  <input type="submit" value="Save Draft">
</form>`
      }
    ]
  },
  {
    id: 'part-04',
    partNum: 'PART 04',
    title: 'HTML Form Elements',
    subtitle: '<select>, <option>, <textarea>, <fieldset>, <legend>, <datalist>, and <output>.',
    visualBlocks: [
      {
        type: 'cards',
        heading: 'Core Container & Specialized Elements',
        items: [
          { title: '<select> & <option>', desc: 'Creates a dropdown list of selectable options.', accent: 'teal' },
          { title: '<textarea>', desc: 'Multi-line text input controlled by rows and cols.', accent: 'orange' },
          { title: '<fieldset> & <legend>', desc: 'Groups related controls inside a titled border box.', accent: 'teal' },
          { title: '<datalist> & <output>', desc: 'Autocomplete suggestions (<datalist>) and live calculation result (<output>).', accent: 'orange' }
        ]
      }
    ],
    conceptTitle: 'Coba Semua Form Elements di Preview',
    conceptPoints: [
      'Gunakan Skenario Cepat untuk mencoba <select>, <textarea>, <fieldset>, <datalist>, dan <output>.'
    ],
    initialHtml: `<form>
  <label for="city">Select City:</label><br>
  <select id="city" name="city">
    <option value="bandung" selected>Bandung</option>
    <option value="jakarta">Jakarta</option>
    <option value="surabaya">Surabaya</option>
  </select><br><br>
  <input type="submit" value="Save City">
</form>`,
    presets: [
      {
        label: '<select> & <option>',
        html: `<form>
  <label for="city">Select City:</label><br>
  <select id="city" name="city">
    <option value="bandung" selected>Bandung</option>
    <option value="jakarta">Jakarta</option>
    <option value="surabaya">Surabaya</option>
  </select><br><br>
  <input type="submit" value="Save City">
</form>`
      },
      {
        label: '<textarea> Multi-Line',
        html: `<form>
  <label for="notes">Order Notes:</label><br>
  <textarea id="notes" name="notes" rows="4" cols="35">Please deliver in the morning before 10:00 AM.</textarea><br><br>
  <input type="submit" value="Save Notes">
</form>`
      },
      {
        label: '<fieldset> & <legend>',
        html: `<form>
  <fieldset>
    <legend>Personal Profile</legend>
    <label>Name:</label> <input type="text" name="name" value="Alex Morgan"><br><br>
    <label>Age:</label> <input type="number" name="age" value="24">
  </fieldset><br>
  <input type="submit" value="Save Profile">
</form>`
      },
      {
        label: '<datalist> Autocomplete',
        html: `<form>
  <label>Choose Browser (ketik "Chr"):</label><br>
  <input list="browsers" name="browser" placeholder="Ketik nama browser...">
  <datalist id="browsers">
    <option value="Chrome">
    <option value="Firefox">
    <option value="Safari">
  </datalist><br><br>
  <input type="submit" value="Select">
</form>`
      },
      {
        label: '<output> Calculation',
        html: `<form oninput="res.value=parseInt(a.value || 0)+parseInt(b.value || 0)">
  <input type="number" id="a" value="50" style="width:70px;"> +
  <input type="number" id="b" value="25" style="width:70px;"> =
  <output name="res" for="a b" style="font-weight:bold;color:#ea580c;font-size:18px;">75</output>
</form>`
      }
    ]
  },
  {
    id: 'part-05',
    partNum: 'PART 05',
    title: 'HTML Input Types',
    subtitle: 'text, password, email, number, range, date, time, month, color, file, url, tel, search, hidden, submit, reset.',
    visualBlocks: [
      {
        type: 'cards',
        heading: 'Input Type Categories',
        items: [
          { title: 'Text & Credentials', desc: 'text, password, email, url, tel, search', accent: 'teal' },
          { title: 'Numeric & Range', desc: 'number, range (slider)', accent: 'orange' },
          { title: 'Date, Color & File', desc: 'date, time, month, color, file', accent: 'teal' },
          { title: 'Actions & Hidden', desc: 'hidden, submit, reset', accent: 'orange' }
        ]
      }
    ],
    conceptTitle: 'Native Browser Widgets',
    conceptPoints: [
      'Pilih Skenario Cepat di bawah untuk mencoba setiap kelompok <input type="...">.'
    ],
    initialHtml: `<form>
  <input type="text" name="username" placeholder="Username" value="admin_web"><br><br>
  <input type="password" name="password" placeholder="Password" value="secret1234"><br><br>
  <input type="email" name="email" placeholder="name@domain.com" value="admin@domain.com"><br><br>
  <input type="submit" value="Submit">
</form>`,
    presets: [
      {
        label: 'text, password, email',
        html: `<form>
  <input type="text" name="username" placeholder="Username" value="admin_web"><br><br>
  <input type="password" name="password" placeholder="Password" value="secret1234"><br><br>
  <input type="email" name="email" placeholder="name@domain.com" value="admin@domain.com"><br><br>
  <input type="submit" value="Submit">
</form>`
      },
      {
        label: 'number & range',
        html: `<form>
  <label>Item Quantity (number):</label><br>
  <input type="number" name="qty" min="1" max="10" value="5"><br><br>
  <label>Audio Volume (range):</label><br>
  <input type="range" name="volume" min="0" max="100" value="65">
</form>`
      },
      {
        label: 'date, time, month',
        html: `<form>
  <input type="date" name="event_date"><br><br>
  <input type="time" name="event_time"><br><br>
  <input type="month" name="billing_month">
</form>`
      },
      {
        label: 'color & file',
        html: `<form>
  <label>Theme Color:</label>
  <input type="color" name="theme" value="#0d9488"><br><br>
  <label>Upload Document:</label><br>
  <input type="file" name="document">
</form>`
      },
      {
        label: 'url, tel, search',
        html: `<form>
  <input type="url" name="website" placeholder="https://website.com"><br><br>
  <input type="tel" name="phone" placeholder="555-019-2834"><br><br>
  <input type="search" name="q" placeholder="Search articles...">
</form>`
      },
      {
        label: 'hidden, submit, reset',
        html: `<form>
  <p style="font-size:12px;color:#64748b;">(Hidden input tidak terlihat di layar, namun mengirim user_id=99 saat disubmit)</p>
  <input type="hidden" name="user_id" value="99">
  <input type="text" name="note" value="Catatan uji"><br><br>
  <input type="submit" value="Send Data">
  <input type="reset" value="Reset">
</form>`
      }
    ]
  },
  {
    id: 'part-06',
    partNum: 'PART 06',
    title: 'HTML Input Attributes',
    subtitle: 'value, readonly, disabled, size, maxlength, placeholder, min, max, step, multiple, autofocus.',
    visualBlocks: [
      {
        type: 'cards',
        heading: 'Key Input Behavior Attributes',
        items: [
          { title: 'readonly vs disabled', desc: 'readonly tetap dikirim saat submit; disabled tidak dikirim.', accent: 'teal' },
          { title: 'size, maxlength, placeholder', desc: 'Mengatur lebar tampilan, batas karakter, dan teks petunjuk.', accent: 'orange' },
          { title: 'min, max, step', desc: 'Membatasi rentang angka dan kelipatan langkah (misal step="10").', accent: 'teal' },
          { title: 'multiple & autofocus', desc: 'Memilih banyak file sekaligus & fokus kursor otomatis saat dimuat.', accent: 'orange' }
        ]
      }
    ],
    conceptTitle: 'Uji Perbedaan readonly vs disabled',
    conceptPoints: [
      'Klik "Test Submit" di preview untuk melihat bahwa input readonly ikut terkirim di payload, sedangkan disabled tidak.'
    ],
    initialHtml: `<form>
  <input type="text" name="editable" value="Initial Value"><br><br>
  <input type="text" name="readonly_field" value="Read Only" readonly><br><br>
  <input type="text" name="disabled_field" value="Disabled" disabled><br><br>
  <input type="submit" value="Test Submit">
</form>`,
    presets: [
      {
        label: 'value, readonly, disabled',
        html: `<form>
  <input type="text" name="editable" value="Initial Value"><br><br>
  <input type="text" name="readonly_field" value="Read Only" readonly><br><br>
  <input type="text" name="disabled_field" value="Disabled" disabled><br><br>
  <input type="submit" value="Test Submit">
</form>`
      },
      {
        label: 'size, maxlength, placeholder',
        html: `<form>
  <label>Postal Code (Max 5 digits):</label><br>
  <input type="text" name="postal" size="10" maxlength="5" placeholder="12345">
</form>`
      },
      {
        label: 'min, max, step',
        html: `<form>
  <label>Multiples of 10 (0 - 100):</label><br>
  <input type="number" name="score" min="0" max="100" step="10" value="30">
</form>`
      },
      {
        label: 'multiple & autofocus',
        html: `<form>
  <label>Auto-focused cursor on load:</label><br>
  <input type="text" name="auto" autofocus placeholder="Autofocus"><br><br>
  <label>Select multiple photos:</label><br>
  <input type="file" name="photos" multiple>
</form>`
      }
    ]
  },
  {
    id: 'part-07',
    partNum: 'PART 07',
    title: 'Input Form Attributes',
    subtitle: 'form, formaction, formmethod, formtarget, and formnovalidate on inputs and buttons.',
    visualBlocks: [
      {
        type: 'cards',
        heading: 'Overriding Form Behavior Per Input',
        items: [
          { title: 'form="mainForm"', desc: 'Menghubungkan input di luar tag <form> agar nilainya tetap ikut terkirim.', accent: 'teal' },
          { title: 'formaction & formmethod', desc: 'Satu form bisa punya tombol submit berbeda tujuan URL dan method HTTP.', accent: 'orange' },
          { title: 'formtarget & formnovalidate', desc: 'Membuka tab baru (_blank) atau melewati validasi required khusus pada tombol tertentu.', accent: 'teal' }
        ]
      }
    ],
    conceptTitle: 'Uji Input di Luar Form & Dual Submit',
    conceptPoints: [
      'Coba ubah nilai "city" di luar <form> lalu klik Submit — nilainya tetap masuk ke payload mainForm!'
    ],
    initialHtml: `<form action="/submit.php" id="mainForm">
  <label>Name (inside form):</label><br>
  <input type="text" name="name" value="Alex"><br><br>
  <input type="submit" value="Submit">
</form>

<div style="margin-top:12px; padding:10px; background:#f8fafc; border:1px dashed #94a3b8; border-radius:8px;">
  <label style="font-size:12px;color:#475569;">Input di luar &lt;form&gt; dengan <code>form="mainForm"</code>:</label><br>
  <input type="text" name="city" form="mainForm" value="Jakarta">
</div>`,
    presets: [
      {
        label: 'form="mainForm" (Outside)',
        html: `<form action="/submit.php" id="mainForm">
  <label>Name (inside form):</label><br>
  <input type="text" name="name" value="Alex"><br><br>
  <input type="submit" value="Submit">
</form>
<div style="margin-top:12px; padding:10px; background:#f8fafc; border:1px dashed #94a3b8; border-radius:8px;">
  <label style="font-size:12px;">Input di luar form:</label><br>
  <input type="text" name="city" form="mainForm" value="Jakarta">
</div>`
      },
      {
        label: 'formaction & formmethod',
        html: `<form action="/default.php" method="get">
  <input type="text" name="title" value="Laporan"><br><br>
  <input type="submit" value="Standard Submit">
  <input type="submit" formaction="/admin.php" formmethod="post" value="Admin Submit (POST)">
</form>`
      },
      {
        label: 'formtarget & formnovalidate',
        html: `<form action="/publish.php">
  <input type="email" name="email" required placeholder="Wajib email valid"><br><br>
  <input type="submit" value="Publish (Validasi)">
  <input type="submit" formnovalidate formtarget="_blank" value="Preview (Bypass Validasi)">
</form>`
      }
    ]
  },
  {
    id: 'part-08',
    partNum: 'PART 08',
    title: 'HTML Form Validation',
    subtitle: 'Native browser validation using required, pattern (regex), minlength, min/max, and input types.',
    visualBlocks: [
      {
        type: 'cards',
        heading: 'Built-in Validation Rules',
        items: [
          { title: 'required', desc: 'Memastikan field wajib diisi sebelum form dapat disubmit.', accent: 'teal' },
          { title: 'pattern="[A-Za-z]{3}"', desc: 'Memvalidasi input menggunakan ekspresi reguler (Regex) dan title pesan.', accent: 'orange' },
          { title: 'minlength, min, max, email', desc: 'Mengatur panjang minimal password, rentang angka, dan format email.', accent: 'teal' }
        ]
      }
    ],
    conceptTitle: 'Validasi Otomatis Tanpa JavaScript',
    conceptPoints: [
      'Coba klik Submit dengan field kosong atau kode negara selain 3 huruf untuk melihat peringatan native browser.'
    ],
    initialHtml: `<form>
  <label for="name">Required Name:</label><br>
  <input type="text" id="name" name="name" required placeholder="Wajib diisi"><br><br>

  <label for="code">Country Code (3 Letters):</label><br>
  <input type="text" id="code" name="code" pattern="[A-Za-z]{3}" title="Three-letter country code" placeholder="USA"><br><br>

  <input type="submit" value="Submit">
</form>`,
    presets: [
      {
        label: 'required & pattern',
        html: `<form>
  <label for="name">Required Name:</label><br>
  <input type="text" id="name" name="name" required placeholder="Wajib diisi"><br><br>
  <label for="code">Country Code (3 Letters):</label><br>
  <input type="text" id="code" name="code" pattern="[A-Za-z]{3}" title="Three-letter country code" placeholder="USA"><br><br>
  <input type="submit" value="Submit">
</form>`
      },
      {
        label: 'minlength, min/max & email',
        html: `<form>
  <label>Password (min 8 chars):</label><br>
  <input type="password" name="pwd" minlength="8" required><br><br>
  <label>Age (18 - 60):</label><br>
  <input type="number" name="age" min="18" max="60" value="25"><br><br>
  <label>Email:</label><br>
  <input type="email" name="email" required placeholder="user@domain.com"><br><br>
  <input type="submit" value="Validate">
</form>`
      }
    ]
  },
  {
    id: 'part-09',
    partNum: 'PART 09',
    title: 'HTML Progress and Meter',
    subtitle: 'Distinguishing <progress> (task completion) from <meter> (scalar measurement within a range).',
    visualBlocks: [
      {
        type: 'cards',
        heading: 'Difference Between <progress> and <meter>',
        items: [
          {
            title: '<progress> Element',
            desc: 'Purpose: Tracks completion progress of an ongoing task. Examples: File uploads or multi-step setup wizards.',
            accent: 'teal'
          },
          {
            title: '<meter> Element',
            desc: 'Purpose: Measures a scalar value within a known range. Examples: Storage capacity, battery level, or quiz score.',
            accent: 'orange'
          }
        ]
      }
    ],
    conceptTitle: 'Thresholds pada <meter>',
    conceptPoints: [
      '<meter> mengubah warna secara otomatis berdasarkan atribut low, high, dan optimum.',
      'Coba ubah value="6" pada <meter> menjadi 2 atau 9 di editor untuk melihat perubahan warnanya!'
    ],
    initialHtml: `<div style="space-y: 12px;">
  <div style="margin-bottom: 14px;">
    <label for="download" style="font-weight:600;">Downloading File (70%):</label><br>
    <progress id="download" value="70" max="100" style="width: 260px; height: 20px;">70%</progress>
  </div>

  <div>
    <label for="disk" style="font-weight:600;">Disk Usage (6 of 10 GB):</label><br>
    <meter id="disk" value="6" min="0" max="10" low="3" high="8" optimum="2" style="width: 260px; height: 22px;">6 of 10 GB</meter>
    <p style="font-size:12px; color:#64748b; margin-top:4px;">Warna bergeser otomatis sesuai threshold low="3" high="8" optimum="2".</p>
  </div>
</div>`
  }
];
