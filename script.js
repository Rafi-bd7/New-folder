// Initial Portfolio Data (Extracted from your CV)
const defaultData = {
    name: "MD. REDWAN MAHBUB RAFI",
    title: "Aspiring Computer Science & Engineering Student",
    summary: "Aspiring Computer Science & Engineering student with a specialized focus on AI Robotics and Intelligent Machines. I combine a strong foundation in software development and database management with a passion for bridging the gap between code and physical automation. Seeking an internship to leverage my diverse skill set in a professional environment that values innovation, data-driven decisions, and scalable technology.",
    email: "redwanrafi8658@gmail.com",
    phone: "+8801940538340",
    github: "https://www.github.com/Rafi-bd7",
    linkedin: "https://www.linkedin.com/in/red-rafi/",
    education: [
        { year: "2022-2026", degree: "BSc in Computer Science and Engineering", inst: "Independent University, Bangladesh (IUB)", result: "CGPA: 3.12/4" },
        { year: "2020", degree: "Higher Secondary Certificate (HSC)", inst: "Notre Dame College, Mymensingh", result: "GPA: 5.00/5" },
        { year: "2018", degree: "Secondary School Certificate (SSC)", inst: "Kushtia Zilla School, Kushtia", result: "GPA: 5.00/5" }
    ],
    skills: [
        { category: "Languages", items: "Python, JavaScript, PHP, React.js, C, C++" },
        { category: "Web", items: "HTML, CSS, PHP" },
        { category: "Database", items: "MySQL" },
        { category: "Tools", items: "GitHub, VS Code, Android Studio, Postman, Google Colab, Jira, LaTeX, Adobe Illustrator, Canva" }
    ],
    softSkills: "Efficiently handling multiple concurrent tasks, Analytical Thinking, Project & Time Management, Communication, Problem Solving, Teamwork, Leadership",
    projects: [
        { title: "Smart Hostel Management System", desc: "Built a responsive, secure Student Dashboard using HTML, CSS, and JavaScript, integrating a live notice slider, a QR-based digital ID system.", link: "https://github.com/Rafi-bd7/smart-hostel-management-system" },
        { title: "Meal Manager", desc: "Architected a full-stack Meal Management System using JavaScript and Firebase, featuring real-time data synchronization.", link: "https://github.com/Rafi-bd7/Meal-manager" },
        { title: "AETHER Weather", desc: "Engineered a high-performance weather application with responsive glassmorphism aesthetics, integrating real-time API data.", link: "https://github.com/Rafi-bd7/weather-app" }
    ],
    certifications: [
        { title: "React.js Training", provider: "Creative IT Institute" },
        { title: "Student and Mentorship", provider: "LFE Program, IUB" }
    ],
    activities: [
        { role: "Sub Executive", org: "Jukti-Club of CSE, IUB | 24/25", desc: "Orchestrated resource allocation and logistical planning for campus-wide initiatives." },
        { role: "Executive Board Member", org: "IUB Volleyball Club | 24/25", desc: "Managed all logistical operations and event planning for the club." }
    ],
    profileImg: "profile.png"
};

let portfolioData = JSON.parse(localStorage.getItem('portfolioData')) || defaultData;

// --- Rendering Logic ---

function renderPortfolio() {
    // Basic Info
    document.getElementById('hero-name').innerHTML = `${portfolioData.name.split(' ').slice(0, -1).join(' ')} <span>${portfolioData.name.split(' ').pop()}</span>`;
    document.getElementById('hero-title').innerText = portfolioData.title;
    document.getElementById('hero-summary').innerText = portfolioData.summary;
    document.getElementById('contact-phone').innerText = portfolioData.phone;
    document.getElementById('contact-email').innerText = portfolioData.email;
    document.getElementById('social-github').href = portfolioData.github;
    document.getElementById('social-linkedin').href = portfolioData.linkedin;
    document.getElementById('social-email').href = `mailto:${portfolioData.email}`;
    
// Update Profile Images
    const pImgs = [
        document.getElementById('main-profile-img'), 
        document.getElementById('cv-profile-img'),
        document.getElementById('dashboard-photo-preview')
    ];
    
    const placeholder = 'https://via.placeholder.com/400x400?text=Upload+Photo';
    
    pImgs.forEach(img => {
        if (img) {
            // Try saved base64 first, then profile.png, then profile.jpg, then profile.jpeg
            img.src = portfolioData.profileImg || 'profile.png';
            
            img.onerror = function() {
                if (this.src.endsWith('profile.png')) {
                    this.src = 'profile.jpg';
                } else if (this.src.endsWith('profile.jpg')) {
                    this.src = 'profile.jpeg';
                } else {
                    this.src = placeholder;
                    this.onerror = null;
                }
            };
        }
    });

    // Education
    const eduContainer = document.getElementById('education-container');
    eduContainer.innerHTML = portfolioData.education.map(edu => `
        <div class="glass-card">
            <span class="edu-year">${edu.year}</span>
            <h3>${edu.degree}</h3>
            <p>${edu.inst}</p>
            <p class="label">${edu.result}</p>
        </div>
    `).join('');

    // Skills
    const skillsContainer = document.getElementById('skills-container');
    skillsContainer.innerHTML = portfolioData.skills.map(s => `
        <div class="skill-category">
            <h3><i class="fas fa-code"></i> ${s.category}</h3>
            <div class="skill-list">
                ${s.items.split(',').map(item => `<span class="skill-tag">${item.trim()}</span>`).join('')}
            </div>
        </div>
    `).join('');

    // Soft Skills
    const softSkillsContainer = document.getElementById('soft-skills-container');
    if (softSkillsContainer) {
        softSkillsContainer.innerHTML = portfolioData.softSkills.split(',').map(s => `
            <span class="skill-tag soft">${s.trim()}</span>
        `).join('');
    }

    // Projects
    const projectsContainer = document.getElementById('projects-container');
    projectsContainer.innerHTML = portfolioData.projects.map(p => `
        <div class="project-card">
            <div class="project-img">
                <i class="fas fa-project-diagram"></i>
            </div>
            <div class="project-content">
                <h3>${p.title}</h3>
                <p>${p.desc}</p>
                <div class="project-links">
                    <a href="${p.link}" class="btn btn-outline sm">View Project</a>
                </div>
            </div>
        </div>
    `).join('');
}

// --- Dashboard Logic ---

const modal = document.getElementById('dashboard-modal');
const toggleBtn = document.getElementById('dashboard-toggle');
const closeBtn = document.querySelector('.close-modal');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

toggleBtn.onclick = () => {
    modal.classList.add('active');
    initDashboard();
};

closeBtn.onclick = () => modal.classList.remove('active');

tabBtns.forEach(btn => {
    btn.onclick = () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab).classList.add('active');
    };
});

function initDashboard() {
    document.getElementById('edit-name').value = portfolioData.name;
    document.getElementById('edit-title').value = portfolioData.title;
    document.getElementById('edit-email').value = portfolioData.email;
    document.getElementById('edit-phone').value = portfolioData.phone;
    document.getElementById('edit-summary').value = portfolioData.summary;
    document.getElementById('edit-github').value = portfolioData.github;
    document.getElementById('edit-linkedin').value = portfolioData.linkedin;
    document.getElementById('edit-soft-skills').value = portfolioData.softSkills;
    
    // Update dashboard preview photo
    const previewImg = document.getElementById('dashboard-photo-preview');
    if (previewImg) {
        previewImg.src = portfolioData.profileImg || 'profile.png';
        previewImg.onerror = function() {
            this.src = 'https://via.placeholder.com/80x80?text=Photo';
        };
    }

    renderEditLists();
}

// Add real-time preview for file upload
document.getElementById('edit-photo-input').onchange = function(e) {
    if (e.target.files && e.target.files[0]) {
        const reader = new FileReader();
        reader.onload = (ev) => {
            document.getElementById('dashboard-photo-preview').src = ev.target.result;
        };
        reader.readAsDataURL(e.target.files[0]);
    }
};

function renderEditLists() {
    // Education Edit List
    document.getElementById('edu-list').innerHTML = portfolioData.education.map((edu, i) => `
        <div class="edit-item">
            <button class="delete-btn" onclick="removeItem('education', ${i})">&times;</button>
            <div class="form-grid">
                <input type="text" placeholder="Year" value="${edu.year}" onchange="updateItem('education', ${i}, 'year', this.value)">
                <input type="text" placeholder="Degree" value="${edu.degree}" onchange="updateItem('education', ${i}, 'degree', this.value)">
                <input type="text" placeholder="Institution" value="${edu.inst}" onchange="updateItem('education', ${i}, 'inst', this.value)" class="full">
            </div>
        </div>
    `).join('');

    // Skills Edit List
    document.getElementById('skills-list-edit').innerHTML = portfolioData.skills.map((s, i) => `
        <div class="edit-item">
            <button class="delete-btn" onclick="removeItem('skills', ${i})">&times;</button>
            <div class="form-grid">
                <input type="text" placeholder="Category" value="${s.category}" onchange="updateItem('skills', ${i}, 'category', this.value)">
                <input type="text" placeholder="Items (comma separated)" value="${s.items}" onchange="updateItem('skills', ${i}, 'items', this.value)">
            </div>
        </div>
    `).join('');

    // Projects Edit List
    document.getElementById('projects-list-edit').innerHTML = portfolioData.projects.map((p, i) => `
        <div class="edit-item">
            <button class="delete-btn" onclick="removeItem('projects', ${i})">&times;</button>
            <div class="form-grid">
                <input type="text" placeholder="Title" value="${p.title}" onchange="updateItem('projects', ${i}, 'title', this.value)">
                <input type="text" placeholder="Link" value="${p.link}" onchange="updateItem('projects', ${i}, 'link', this.value)">
                <textarea placeholder="Description" onchange="updateItem('projects', ${i}, 'desc', this.value)" class="full">${p.desc}</textarea>
            </div>
        </div>
    `).join('');

    // Certifications Edit List
    document.getElementById('cert-list-edit').innerHTML = portfolioData.certifications.map((c, i) => `
        <div class="edit-item">
            <button class="delete-btn" onclick="removeItem('certifications', ${i})">&times;</button>
            <div class="form-grid">
                <input type="text" placeholder="Title" value="${c.title}" onchange="updateItem('certifications', ${i}, 'title', this.value)">
                <input type="text" placeholder="Provider" value="${c.provider}" onchange="updateItem('certifications', ${i}, 'provider', this.value)">
            </div>
        </div>
    `).join('');

    // Activities Edit List
    document.getElementById('acts-list-edit').innerHTML = portfolioData.activities.map((a, i) => `
        <div class="edit-item">
            <button class="delete-btn" onclick="removeItem('activities', ${i})">&times;</button>
            <div class="form-grid">
                <input type="text" placeholder="Role" value="${a.role}" onchange="updateItem('activities', ${i}, 'role', this.value)">
                <input type="text" placeholder="Organization" value="${a.org}" onchange="updateItem('activities', ${i}, 'org', this.value)">
                <textarea placeholder="Description" onchange="updateItem('activities', ${i}, 'desc', this.value)" class="full">${a.desc}</textarea>
            </div>
        </div>
    `).join('');
}

window.updateItem = (type, index, field, value) => {
    portfolioData[type][index][field] = value;
};

window.removeItem = (type, index) => {
    portfolioData[type].splice(index, 1);
    renderEditLists();
};

window.addItem = (type) => {
    if (type === 'education') portfolioData.education.push({ year: "", degree: "", inst: "", result: "" });
    if (type === 'skillGroup') portfolioData.skills.push({ category: "", items: "" });
    if (type === 'project') portfolioData.projects.push({ title: "", desc: "", link: "" });
    if (type === 'certification') portfolioData.certifications.push({ title: "", provider: "" });
    if (type === 'activity') portfolioData.activities.push({ role: "", org: "", desc: "" });
    renderEditLists();
};

document.getElementById('save-dashboard').onclick = async () => {
    portfolioData.name = document.getElementById('edit-name').value;
    portfolioData.title = document.getElementById('edit-title').value;
    portfolioData.email = document.getElementById('edit-email').value;
    portfolioData.phone = document.getElementById('edit-phone').value;
    portfolioData.summary = document.getElementById('edit-summary').value;
    portfolioData.github = document.getElementById('edit-github').value;
    portfolioData.linkedin = document.getElementById('edit-linkedin').value;
    portfolioData.softSkills = document.getElementById('edit-soft-skills').value;

    const photoInput = document.getElementById('edit-photo-input');
    if (photoInput.files && photoInput.files[0]) {
        const reader = new FileReader();
        const base64Img = await new Promise((resolve) => {
            reader.onload = (e) => resolve(e.target.result);
            reader.readAsDataURL(photoInput.files[0]);
        });
        portfolioData.profileImg = base64Img;
    }

    localStorage.setItem('portfolioData', JSON.stringify(portfolioData));
    renderPortfolio();
    modal.classList.remove('active');
    alert('Portfolio & CV Updated Successfully!');
};

// --- PDF Generation Logic ---

document.getElementById('download-cv-btn').onclick = function() {
    const cv = document.getElementById('cv-template');
    
    // Fill CV Data
    document.getElementById('cv-name').innerText = portfolioData.name;
    document.getElementById('cv-contact-list').innerHTML = `
        <div class="cv-contact-item"><i class="fas fa-envelope"></i> ${portfolioData.email}</div>
        <div class="cv-contact-item"><i class="fas fa-phone-alt"></i> ${portfolioData.phone}</div>
        <div class="cv-contact-item"><i class="fab fa-linkedin"></i> ${portfolioData.linkedin.replace('https://www.', '')}</div>
        <div class="cv-contact-item"><i class="fab fa-github"></i> ${portfolioData.github.replace('https://www.', '')}</div>
    `;
    document.getElementById('cv-summary').innerText = portfolioData.summary;
    
    document.getElementById('cv-education').innerHTML = portfolioData.education.map(edu => `
        <div class="cv-item">
            <div class="cv-row">• ${edu.year} : ${edu.degree}</div>
            <p style="margin-left: 1rem;">Institution: ${edu.inst}</p>
        </div>
    `).join('');

    document.getElementById('cv-skills').innerHTML = portfolioData.skills.map(s => `
        <div class="cv-skill-group">
            • <strong>${s.category}:</strong> ${s.items}
        </div>
    `).join('');

    document.getElementById('cv-soft-skills').innerHTML = `<ul>${portfolioData.softSkills.split(',').map(s => `<li>${s.trim()}</li>`).join('')}</ul>`;

    document.getElementById('cv-projects').innerHTML = portfolioData.projects.map(p => `
        <div class="cv-item">
            <p><strong>• ${p.title} - <a href="${p.link}" style="color: blue; text-decoration: none;">${p.link.replace('https://github.com/', 'github.com/')}</a></strong></p>
            <p class="cv-text" style="margin-left: 1rem;">${p.desc}</p>
        </div>
    `).join('');

    document.getElementById('cv-certs').innerHTML = portfolioData.certifications.map(c => `
        <div class="cv-item">
            <p>• <strong>${c.title}</strong> - ${c.provider}</p>
        </div>
    `).join('');

    document.getElementById('cv-acts').innerHTML = portfolioData.activities.map(a => `
        <div class="cv-item">
            <p>• <strong>${a.role}</strong> - ${a.org}</p>
            <p class="cv-text" style="margin-left: 1rem;">(${a.desc})</p>
        </div>
    `).join('');

    // Options for html2pdf
    const opt = {
        margin: [0, 0],
        filename: `${portfolioData.name.replace(/\s+/g, '_')}_CV.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 3, useCORS: true, logging: false },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Show template temporarily for capture
    cv.style.display = 'block';
    html2pdf().from(cv).set(opt).save().then(() => {
        cv.style.display = 'none';
    });
};

// Initial Render
renderPortfolio();

// --- Theme Toggle Logic ---
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Load saved theme
if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-mode');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
}

themeToggle.onclick = () => {
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    
    // Update icon
    if (isLight) {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'light');
    } else {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'dark');
    }
};

// Form Submission (Mock)
document.querySelector('.contact-form').onsubmit = (e) => {
    e.preventDefault();
    alert('Message sent! (This is a demo, no actual email was sent)');
    e.target.reset();
};
