// ---------- Config ----------
// Encoded, decoded silently at runtime
const _ref = "aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2QvZS8yUEFDWC0xdlNlS1IxeVV1WXhnVVdxUndnek9QU2gtN1A5cGh4X0tVWWpPQkMyamhoOGw4ZWhRdldPWjRrdmlsUTBmdlE3ZGI1TmUydHhHRmJsekNodi9wdWI/Z2lkPTAmc2luZ2xlPXRydWUmb3V0cHV0PWNzdg==";
const G_SHEET_URL = atob(_ref);

async function fetchProjects() {
  try {
    // Fetch the CSV from Google Sheets
    const response = await fetch(G_SHEET_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const csvText = await response.text();
    // Convert CSV to array of objects
    const projects = csvToArray(csvText);
    // Get container
    const container = document.getElementById("work-container");
    // Loop through projects and create elements
    projects.forEach((project, index) => {
      const name = escapeHtml(project.name);
      const category = escapeHtml(project.category);
      const img = escapeHtml(project.img);
      const projectElement = document.createElement("a");
      projectElement.href = project.href;
      projectElement.target = "_blank";
      projectElement.rel = "noopener noreferrer";
      projectElement.className = "hover:border-[0.1rem] border-neutral-400 rounded-xl duration-700";
      projectElement.id = `work${index + 1}`; // Unique ID
      projectElement.innerHTML = `
        <img src="${img}" alt="${name}" class="w-auto rounded-xl shadow-md">
        <div class="py-4 space-y-1 ml-2">
          <p class="text-sm text-neutral-900">${name}</p>
          <p class="text-xxs font-mono text-neutral-500">${category}</p>
        </div>
      `;
      container.appendChild(projectElement);
    });
  } catch (error) {
    console.error("Error fetching projects:", error);
  }
}

// Stop quotes or < > in the sheet from breaking the markup
function escapeHtml(value = "") {
  return value.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
}

// Convert CSV to an array of objects
function csvToArray(csvText) {
  const rows = csvText.split(/\r?\n/).slice(1); // Skip header
  return rows
    .filter(row => row.trim() !== "") // Skip empty lines
    .map(row => {
      // Split on commas that are outside quotes, then unquote
      const [name, category, href, img] = row
        .split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/)
        .map(v => v.trim().replace(/^"(.*)"$/, "$1").replace(/""/g, '"'));
      return { name, category, href, img };
    });
}

// Call function on page load
fetchProjects();
