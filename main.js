// ============================================================================
// 01. PROFESSIONAL EXPERIENCE
// ============================================================================

const jobs = [
    {
        title: 'Nuclear Fusion Researcher',
        company: 'Eni SpA',
        date: 'Sep 2024 — Present',
        logo: 'eni',

        items: [
            'Research and development of solid-state neutron detection systems for fusion diagnostics, with a focus on wide-bandgap semiconductor detectors.',

            'Laboratory technical expert for detector characterization, experimental setups, measurement campaigns and instrumentation integration.',

            'Large-scale Geant4 Monte Carlo simulations on HPC systems for radiation transport, particle–matter interactions and detector response modelling.',

            'Development of modular C++ and Python scientific software for simulations, experimental data processing and statistical analysis.',

            'Mechanical CAD and PCB design for detector systems, readout electronics and experimental setups.',

            'Distributed laboratory applications for instrument communication, control, data acquisition and automated workflow orchestration.'
        ],

        skills: [
            'Geant4',
            'C++',
            'Python',
            'HPC',
            'PBS / Slurm',
            'ROOT',
            'HDF5',
            'FreeCAD',
            'KiCad',
            'Instrumentation',
            'Distributed systems'
        ]
    },

    {
        title: 'Data Analyst',
        company: 'Luxoft (DXC Group)',
        date: 'Jan 2024 — Sep 2024',
        logo: 'luxoft',

        items: [
            'Analysed large-scale automotive fleet data for ADAS and autonomous driving using Python, PySpark and SQL.',

            'Developed distributed data processing pipelines with Apache Spark and AWS EMR, S3 and Athena.',

            'Built interactive QuickSight dashboards and analytical reports to support engineering decisions.',

            'Collaborated with international cross-functional teams using Large-Scale Scrum.'
        ],

        skills: [
            'Python',
            'PySpark',
            'SQL',
            'AWS EMR',
            'S3',
            'Athena',
            'QuickSight',
            'Agile'
        ]
    },

    {
        title: 'Software Developer — Python, C++',
        company: 'Luxoft (DXC Group)',
        date: 'Sep 2022 — Sep 2024',
        logo: 'luxoft',

        items: [
            'Developed and maintained KPIs for autonomous driving and ADAS validation, including safety-critical emergency braking scenarios.',

            'Implemented software components and statistical algorithms for automotive data processing and performance evaluation.',

            'Contributed to automated development, testing and data processing workflows.',

            'Worked as a technical consultant for a major German automotive manufacturer in an international engineering environment.'
        ],

        skills: [
            'Python',
            'C++',
            'Git',
            'Docker',
            'Bazel',
            'Jenkins',
            'Airflow',
            'Grafana',
            'ADAS'
        ]
    },

    {
        title: 'Master’s Thesis Researcher',
        company: 'Università degli Studi di Torino · INFN · CERN',
        date: 'Sep 2021 — Jun 2022',
        logo: 'unito',

        items: [
            'Computational particle physics research for the CMS experiment at CERN, focusing on Monte Carlo event generator tuning and soft QCD modelling.',

            'Investigated feed-forward neural networks for Monte Carlo generator parameter optimization.',

            'Applied statistical analysis, numerical optimization and scientific computing to compare simulation predictions with experimental measurements.'
        ],

        skills: [
            'Particle physics',
            'Soft QCD',
            'Monte Carlo',
            'Machine learning',
            'Python',
            'Statistics'
        ]
    }
];


// ============================================================================
// 02. TECHNICAL SKILLS
// ============================================================================

const skills = [
    {
        title: 'Physics & scientific computing',
        icon: 'atom',

        items: [
            'Nuclear and particle physics',
            'Fusion diagnostics',
            'Radiation transport',
            'Semiconductor detectors',
            'Monte Carlo',
            'Statistics',
            'Machine learning'
        ]
    },

    {
        title: 'Programming & architecture',
        icon: 'code',

        items: [
            'Python',
            'C++',
            'Bash',
            'SQL',
            'OOP',
            'Design patterns',
            'Distributed systems'
        ]
    },

    {
        title: 'Simulation & HPC',
        icon: 'cpu',

        items: [
            'Geant4',
            'ROOT',
            'HPC',
            'Parallel computing',
            'PBS',
            'Slurm',
            'CMake',
            'Linux',
            'Windows'
        ]
    },

    {
        title: 'Data science & management',
        icon: 'chart',

        items: [
            'NumPy',
            'SciPy',
            'Pandas',
            'Matplotlib',
            'PySpark',
            'HDF5',
            'AWS',
            'Data pipelines'
        ]
    },

    {
        title: 'Experimental physics & engineering',
        icon: 'tool',

        items: [
            'Detector characterization',
            'Instrument control',
            'Data acquisition',
            'Workflow automation',
            'FreeCAD',
            'KiCad'
        ]
    },

    {
        title: 'Development tools',
        icon: 'git',

        items: [
            'Git',
            'GitHub',
            'Docker',
            'Jenkins',
            'VSCode',
            'Jira',
            'LaTeX'
        ]
    }
];


// ============================================================================
// 03. EDUCATION
// ============================================================================

const degrees = [
    {
        level: 'Postgraduate specialization',
        title: 'Next-Gen Nuclear Power: Fusion and Advanced Reactors',
        school: 'Politecnico di Torino & Eni',

        date: 'Sep 2024 — Sep 2025',
        grade: '110/110 cum laude',

        thesis: 'Geant4 simulation of high-bandwidth semiconductor detectors'
    },

    {
        level: 'Master’s degree',
        title: 'Nuclear and Subnuclear Physics',
        school: 'Università degli Studi di Torino',

        date: 'Oct 2019 — Jun 2022',
        grade: '110/110 cum laude',

        thesis: 'Soft QCD parameters tuning using feed-forward neural networks'
    },

    {
        level: 'Bachelor’s degree',
        title: 'Physics',
        school: 'Università degli Studi di Torino',

        date: 'Sep 2016 — Oct 2019',
        grade: '103/110',

        thesis: 'Framework for the Analysis of Monolithic Active Pixel Sensors'
    }
];


// ============================================================================
// 04. PERSONALITY
// ============================================================================

const personality = [
    {
        label: 'Kind, friendly & team worker',
        value: 8
    },
    {
        label: 'Learning new things',
        value: 6
    },
    {
        label: 'Hard work & problem solving',
        value: 5
    },
    {
        label: 'Working under pressure',
        value: 3
    },
    {
        label: 'Coffee required',
        value: 2
    }
];


// ============================================================================
// 05. SVG ICON DEFINITIONS
// ============================================================================

const paths = {

    atom: `
        <ellipse cx="16" cy="16" rx="14" ry="6"/>

        <ellipse
            cx="16" cy="16"
            rx="14" ry="6"
            transform="rotate(60 16 16)"
        />

        <ellipse
            cx="16" cy="16"
            rx="14" ry="6"
            transform="rotate(120 16 16)"
        />

        <circle cx="16" cy="16" r="2"/>
    `,

    code: `
        <path d="M11 7 3 16l8 9m10-18 8 9-8 9M19 4l-6 24"/>
    `,

    cpu: `
        <rect x="7" y="7" width="18" height="18" rx="3"/>

        <rect x="12" y="12" width="8" height="8"/>

        <path d="
            M11 2v5
            m10-5v5
            M11 25v5
            m10-5v5
            M2 11h5
            m-5 10h5
            m18-10h5
            m-5 10h5
        "/>
    `,

    chart: `
        <path d="M4 3v25h25M8 22l6-9 5 5 9-13"/>
    `,

    tool: `
        <path d="
            m5 27 15-15
            M19 5
            a8 8 0 0 0-5 9
            l-12 12 4 4 12-12
            a8 8 0 0 0 9-11
            l-5 5-4-4 5-5z
        "/>
    `,

    git: `
        <circle cx="8" cy="6" r="3"/>
        <circle cx="8" cy="26" r="3"/>
        <circle cx="24" cy="9" r="3"/>

        <path d="M8 9v14m16-11c0 9-16 5-16 11"/>
    `
};


// ============================================================================
// 06. HTML GENERATION UTILITIES
// ============================================================================

/**
 * Generate a container of skill tags.
 *
 * @param {string[]} items - List of skill names.
 * @returns {string} HTML representation of the tags.
 */
function tags(items) {

    return `
        <div class="tags">
            ${items.map(item => `
                <span>${item}</span>
            `).join('')}
        </div>
    `;
}


// ============================================================================
// 07. RENDER PROFESSIONAL EXPERIENCE
// ============================================================================

function renderJobs() {

    const container = document.querySelector('#jobs');

    container.innerHTML = jobs.map(job => {

        const logoAlt = job.logo === 'unito'
            ? 'University of Turin'
            : job.logo;

        return `
            <article class="job reveal">

                <div class="job-head">

                    <div class="logo">
                        <img
                            src="assets/${job.logo}.png"
                            alt="${logoAlt} logo"
                        >
                    </div>

                    <div>
                        <h3>${job.title}</h3>

                        <div class="company">
                            ${job.company}
                        </div>
                    </div>

                    <div class="date">
                        ${job.date}
                        <br>
                        Turin, Italy
                    </div>

                </div>

                <ul>
                    ${job.items.map(item => `
                        <li>${item}</li>
                    `).join('')}
                </ul>

                <div class="skill-label">
                    SKILLS & TECHNOLOGIES
                </div>

                ${tags(job.skills)}

            </article>
        `;

    }).join('');
}


// ============================================================================
// 08. RENDER TECHNICAL SKILLS
// ============================================================================

function renderSkills() {

    const container = document.querySelector('#skills');

    container.innerHTML = skills.map(skill => `

        <article class="skill reveal">

            <svg
                class="skill-icon"
                viewBox="0 0 32 32"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                aria-hidden="true"
            >
                ${paths[skill.icon]}
            </svg>

            <h3>${skill.title}</h3>

            ${tags(skill.items)}

        </article>

    `).join('');
}


// ============================================================================
// 09. RENDER EDUCATION
// ============================================================================

function renderDegrees() {

    const container = document.querySelector('#degrees');

    container.innerHTML = degrees.map(degree => `

        <article class="degree reveal">

            <div class="eyebrow">
                ${degree.level}
            </div>

            <h3>${degree.title}</h3>

            <p>${degree.school}</p>

            <div class="date">
                ${degree.date}
            </div>

            <div class="grade">
                ${degree.grade}
            </div>

            <small>THESIS</small>

            <p>${degree.thesis}</p>

        </article>

    `).join('');
}


// ============================================================================
// 10. RENDER PERSONALITY GRAPH
// ============================================================================

function renderPersonality() {

    const container = document.querySelector('#personality');

    const maxValue = Math.max(
        ...personality.map(item => item.value)
    );

    container.innerHTML = personality.map(item => {

        const percentage = item.value / maxValue * 100;

        return `
            <div class="bar-row">

                <div class="bar-title">
                    <span>${item.label}</span>
                    <span>${item.value}</span>
                </div>

                <div class="bar-track">

                    <div
                        class="bar-fill"
                        style="width: ${percentage}%"
                    ></div>

                </div>

            </div>
        `;

    }).join('');
}


// ============================================================================
// 11. SCROLL REVEAL ANIMATIONS
// ============================================================================

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;


function initializeRevealAnimations() {

    document.documentElement.classList.add('js');

    const elements = document.querySelectorAll('.reveal');

    // Disable animations if reduced motion is requested
    // or IntersectionObserver is unavailable.

    if (
        reducedMotion ||
        !('IntersectionObserver' in window)
    ) {
        elements.forEach(element => {
            element.classList.add('visible');
        });

        return;
    }

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('visible');

                    observer.unobserve(entry.target);
                }
            });
        },

        {
            threshold: 0.08
        }
    );

    elements.forEach(element => {
        observer.observe(element);
    });
}


// ============================================================================
// 12. MOBILE NAVIGATION
// ============================================================================

function initializeNavigation() {

    const menu = document.querySelector('.menu');
    const links = document.querySelector('.links');

    // Open or close the mobile navigation menu.

    menu.addEventListener('click', () => {

        const isOpen = links.classList.toggle('open');

        menu.setAttribute('aria-expanded', isOpen);
    });

    // Close the menu after selecting a navigation link.

    links.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            links.classList.remove('open');

            menu.setAttribute(
                'aria-expanded',
                'false'
            );
        });
    });
}


// ============================================================================
// 13. SCROLL PROGRESS AND ACTIVE NAVIGATION
// ============================================================================

function updateScrollState() {

    const progress = document.querySelector('.progress');

    const navigationLinks = document.querySelectorAll(
        '.links a'
    );

    const sections = document.querySelectorAll(
        'main section[id]'
    );

    // Calculate the page scrolling progress.

    const maxScroll =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const percentage = maxScroll > 0
        ? window.scrollY / maxScroll * 100
        : 0;

    progress.style.width = `${percentage}%`;

    // Identify the currently visible section.

    let activeSection = '';

    sections.forEach(section => {

        const position = section.getBoundingClientRect();

        if (position.top <= 150) {
            activeSection = section.id;
        }
    });

    // Highlight the corresponding navigation link.

    navigationLinks.forEach(link => {

        link.classList.toggle(
            'active',
            link.hash === `#${activeSection}`
        );
    });
}


function initializeScrollTracking() {

    window.addEventListener(
        'scroll',
        updateScrollState,
        { passive: true }
    );

    updateScrollState();
}


// ============================================================================
// 14. HERO SCIENTIFIC ANIMATION
// ============================================================================

const orbitConfig = {

    orbitCount: 7,

    gridDivisions: 14,

    horizontalRadius: 0.42,

    verticalRadius: 0.17,

    verticalRadiusStep: 0.025,

    particleRadius: 3,

    particleGlow: 12,

    animationSpeed: 0.00045,

    colors: {
        grid: '#183044',

        orbitBlue: '#77a9ff55',
        orbitTeal: '#58e2d255',

        particleBlue: '#77a9ff',
        particleTeal: '#58e2d2'
    }
};


function initializeOrbitAnimation() {

    const canvas = document.querySelector('#orbit');

    if (!canvas) {
        return;
    }

    const ctx = canvas.getContext('2d');

    if (!ctx) {
        return;
    }

    let size = 500;


    // ------------------------------------------------------------------------
    // Canvas resizing
    // ------------------------------------------------------------------------

    function resize() {

        size = canvas.clientWidth;

        const pixelRatio = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = size * pixelRatio;
        canvas.height = size * pixelRatio;

        ctx.setTransform(
            pixelRatio,
            0,
            0,
            pixelRatio,
            0,
            0
        );

        if (reducedMotion) {
            draw(0);
        }
    }


    // ------------------------------------------------------------------------
    // Background scientific grid
    // ------------------------------------------------------------------------

    function drawGrid() {

        ctx.strokeStyle = orbitConfig.colors.grid;
        ctx.lineWidth = 0.6;

        const step = size / orbitConfig.gridDivisions;

        for (let i = 0; i <= size; i += step) {

            ctx.beginPath();

            // Vertical line.

            ctx.moveTo(i, 0);
            ctx.lineTo(i, size);

            // Horizontal line.

            ctx.moveTo(0, i);
            ctx.lineTo(size, i);

            ctx.stroke();
        }
    }


    // ------------------------------------------------------------------------
    // Individual particle orbit
    // ------------------------------------------------------------------------

    function drawOrbit(index, time) {

        const center = size / 2;

        const angle =
            index * Math.PI / orbitConfig.orbitCount;

        const radiusX =
            size * orbitConfig.horizontalRadius;

        const radiusY = size * (
            orbitConfig.verticalRadius +
            orbitConfig.verticalRadiusStep * index
        );

        const isBlue = index % 2 !== 0;

        ctx.save();

        ctx.translate(center, center);
        ctx.rotate(angle);

        // Draw the elliptical trajectory.

        ctx.strokeStyle = isBlue
            ? orbitConfig.colors.orbitBlue
            : orbitConfig.colors.orbitTeal;

        ctx.lineWidth = 1;

        ctx.beginPath();

        ctx.ellipse(
            0,
            0,
            radiusX,
            radiusY,
            0,
            0,
            Math.PI * 2
        );

        ctx.stroke();

        // Calculate the particle position.

        const direction = isBlue ? -1 : 1;

        const phase =
            time *
            orbitConfig.animationSpeed *
            direction +
            index * 1.7;

        const particleX = radiusX * Math.cos(phase);
        const particleY = radiusY * Math.sin(phase);

        // Draw the moving particle.

        ctx.fillStyle = isBlue
            ? orbitConfig.colors.particleBlue
            : orbitConfig.colors.particleTeal;

        ctx.shadowColor = ctx.fillStyle;

        ctx.shadowBlur = orbitConfig.particleGlow;

        ctx.beginPath();

        ctx.arc(
            particleX,
            particleY,
            orbitConfig.particleRadius,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
    }


    // ------------------------------------------------------------------------
    // Animation rendering loop
    // ------------------------------------------------------------------------

    function draw(time) {

        ctx.clearRect(
            0,
            0,
            size,
            size
        );

        drawGrid();

        for (
            let index = 0;
            index < orbitConfig.orbitCount;
            index++
        ) {
            drawOrbit(index, time);
        }

        if (!reducedMotion) {
            requestAnimationFrame(draw);
        }
    }


    // ------------------------------------------------------------------------
    // Start animation
    // ------------------------------------------------------------------------

    resize();

    window.addEventListener('resize', resize);

    if (!reducedMotion) {
        requestAnimationFrame(draw);
    }
}


// ============================================================================
// 15. FOOTER
// ============================================================================

function initializeFooter() {

    const year = document.querySelector('#year');

    if (year) {
        year.textContent = new Date().getFullYear();
    }
}


// ============================================================================
// 16. APPLICATION INITIALIZATION
// ============================================================================

function initializeWebsite() {

    // Generate dynamic content.

    renderJobs();
    renderSkills();
    renderDegrees();
    renderPersonality();

    // Initialize interface components.

    initializeNavigation();
    initializeScrollTracking();
    initializeRevealAnimations();

    // Initialize scientific animation.

    initializeOrbitAnimation();

    // Update footer information.

    initializeFooter();
}


// Wait for the HTML document to be available.

if (document.readyState === 'loading') {

    document.addEventListener(
        'DOMContentLoaded',
        initializeWebsite
    );

} else {

    initializeWebsite();
}