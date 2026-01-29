// Generate standalone HTML portfolio with Tailwind CDN
export function generatePortfolioHtml(portfolio) {
  const { personal, skills, projects, contact } = portfolio;

  const hasContactInfo =
    contact.email || contact.phone || contact.linkedin || contact.github || contact.twitter;

  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    const category = skill.category || "Other";
    if (!acc[category]) acc[category] = [];
    acc[category].push(skill);
    return acc;
  }, {});

  const categoryOrder = ["Frontend", "Backend", "Database", "DevOps & Tools", "Mobile", "Other"];
  const sortedCategories = Object.keys(groupedSkills).sort((a, b) => {
    const indexA = categoryOrder.indexOf(a);
    const indexB = categoryOrder.indexOf(b);
    if (indexA === -1 && indexB === -1) return a.localeCompare(b);
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    return indexA - indexB;
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${personal.name || "Portfolio"} - Portfolio</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    html { scroll-behavior: smooth; }
    body {
      background: #ffffff;
      min-height: 100vh;
    }
  </style>
</head>
<body>
  <!-- Navigation -->
  <nav class="fixed top-0 left-0 right-0 z-40">
    <div class="max-w-6xl mx-auto px-6">
      <div class="flex items-center justify-between h-16">
        <span class="font-bold text-lg text-black">${personal.name || "Portfolio"}</span>
        <div class="flex gap-1">
          <a href="#hero" class="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-black hover:bg-gray-100">Home</a>
          ${skills.length > 0 ? '<a href="#skills" class="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-black hover:bg-gray-100">Skills</a>' : ""}
          <a href="#projects" class="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-black hover:bg-gray-100">Projects</a>
          ${hasContactInfo ? '<a href="#contact" class="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-black hover:bg-gray-100">Contact</a>' : ""}
        </div>
      </div>
    </div>
  </nav>

  <!-- Hero Section -->
  <section id="hero" class="min-h-screen flex items-center justify-center px-6 pt-16 bg-white">
    <div class="text-center max-w-4xl">
      ${personal.image ? `<img src="${personal.image}" alt="${personal.name}" class="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-gray-200">` : ""}
      <h1 class="text-4xl md:text-6xl font-bold mb-4 text-black">Hello, My name is <span class="text-red-500">${personal.name || "Your Name"}</span></h1>
      <p class="text-xl md:text-2xl mb-6 text-red-500">${personal.title || "Your Title"}</p>
      ${personal.bio ? `<p class="text-gray-600 max-w-2xl mx-auto">${personal.bio}</p>` : ""}
    </div>
  </section>

  ${skills.length > 0 ? `
  <!-- Skills Section -->
  <section id="skills" class="py-20 px-6">
    <div class="max-w-4xl mx-auto">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-4 text-black">Skills</h2>
      <p class="text-gray-600 text-center mb-12">Technologies and tools I work with</p>
      <div class="space-y-8">
        ${sortedCategories.map(category => `
          <div>
            <h3 class="text-lg font-semibold mb-4 text-center text-black">${category}</h3>
            <div class="flex flex-wrap justify-center gap-3">
              ${groupedSkills[category].map(skill => `
                <span class="px-5 py-3 bg-blue-600 rounded-xl hover:bg-blue-700 transition-all font-medium text-white">${skill.name}</span>
              `).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  </section>
  ` : ""}

  <!-- Projects Section -->
  <section id="projects" class="py-20 px-6">
    <div class="max-w-6xl mx-auto">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-4 text-black">Projects</h2>
      <p class="text-gray-600 text-center mb-12">Some of my recent work</p>
      ${projects.length === 0 ? `
        <p class="text-center text-gray-500">No projects to display</p>
      ` : `
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          ${projects.map(project => `
            <div class="bg-gray-100 rounded-xl overflow-hidden hover:bg-gray-200 transition-all border border-gray-200 shadow-sm">
              ${project.image ? `<img src="${project.image}" alt="${project.title}" class="w-full h-48 object-cover">` : `
                <div class="w-full h-48 flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800">
                  <svg class="w-16 h-16 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
              `}
              <div class="p-6">
                <h3 class="text-xl font-bold mb-2 text-black">${project.title}</h3>
                <p class="text-gray-600 mb-4">${project.description}</p>
                ${project.tags && project.tags.length > 0 ? `
                  <div class="flex flex-wrap gap-2 mb-4">
                    ${project.tags.map(tag => `<span class="px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-600">${tag}</span>`).join("")}
                  </div>
                ` : ""}
                <div class="flex gap-3">
                  ${project.link ? `<a href="${project.link}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700">Demo</a>` : ""}
                  ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 px-4 py-2 bg-gray-200 text-black rounded-lg text-sm font-medium hover:bg-gray-300">Code</a>` : ""}
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      `}
    </div>
  </section>

  ${hasContactInfo ? `
  <!-- Contact Section -->
  <section id="contact" class="py-20 px-6">
    <div class="max-w-4xl mx-auto text-center">
      <h2 class="text-3xl md:text-4xl font-bold mb-4 text-black">Get In Touch</h2>
      <p class="text-gray-600 mb-12">Interested in working together? Feel free to reach out!</p>

      <div class="flex flex-wrap justify-center gap-6 mb-12">
        ${contact.email ? `
          <a href="mailto:${contact.email}" class="flex items-center gap-3 px-6 py-4 bg-blue-600 rounded-xl hover:bg-blue-700 transition-all">
            <div class="w-12 h-12 rounded-full flex items-center justify-center bg-red-600">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
            </div>
            <div class="text-left">
              <p class="text-sm text-gray-200">Email</p>
              <p class="font-medium text-white">${contact.email}</p>
            </div>
          </a>
        ` : ""}
        ${contact.phone ? `
          <a href="tel:${contact.phone}" class="flex items-center gap-3 px-6 py-4 bg-blue-600 rounded-xl hover:bg-blue-700 transition-all">
            <div class="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
            </div>
            <div class="text-left">
              <p class="text-sm text-gray-200">Phone</p>
              <p class="font-medium text-white">${contact.phone}</p>
            </div>
          </a>
        ` : ""}
      </div>

      <div class="flex justify-center gap-4">
        ${contact.linkedin ? `
          <a href="${contact.linkedin}" target="_blank" rel="noopener noreferrer" class="w-14 h-14 bg-[#0077b5] rounded-full flex items-center justify-center hover:scale-110 transition-transform">
            <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>
        ` : ""}
        ${contact.github ? `
          <a href="${contact.github}" target="_blank" rel="noopener noreferrer" class="w-14 h-14 bg-gray-800 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
            <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
        ` : ""}
        ${contact.twitter ? `
          <a href="${contact.twitter}" target="_blank" rel="noopener noreferrer" class="w-14 h-14 bg-[#1da1f2] rounded-full flex items-center justify-center hover:scale-110 transition-transform">
            <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
          </a>
        ` : ""}
      </div>

      <p class="mt-12 text-gray-500 text-sm">&copy; ${new Date().getFullYear()} ${personal.name || "Portfolio"}. All rights reserved.</p>
    </div>
  </section>
  ` : ""}
</body>
</html>`;
}

export function downloadHtml(portfolio) {
  const html = generatePortfolioHtml(portfolio);
  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "portfolio.html";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
