// Main JavaScript logic for portfolio

document.addEventListener('DOMContentLoaded', () => {
    // Initialize portfolio
    initPortfolio();
    loadNavbar();
    loadProjects();
    loadFooter();
});

async function initPortfolio() {
    console.log('Initializing portfolio...');
    // Add initialization logic here
}

async function loadNavbar() {
    try {
        const response = await fetch('components/navbar.html');
        const navbarHTML = await response.text();
        const navbarContainer = document.getElementById('navbar-container');
        if (navbarContainer) {
            navbarContainer.innerHTML = navbarHTML;
        }
    } catch (error) {
        console.error('Error loading navbar:', error);
    }
}

async function loadProjects() {
    try {
        const response = await fetch('data/projects.json');
        const projects = await response.json();
        
        const projectsContainer = document.getElementById('projects-container');
        if (projectsContainer) {
            const projectsHTML = projects.map(project => `
                <div class="project-card fade-in">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <a href="${project.link}">View Project</a>
                </div>
            `).join('');
            projectsContainer.innerHTML = projectsHTML;
        }
    } catch (error) {
        console.error('Error loading projects:', error);
    }
}

async function loadFooter() {
    try {
        const response = await fetch('components/footer.html');
        const footerHTML = await response.text();
        const footerContainer = document.getElementById('footer-container');
        if (footerContainer) {
            footerContainer.innerHTML = footerHTML;
        }
    } catch (error) {
        console.error('Error loading footer:', error);
    }
}
