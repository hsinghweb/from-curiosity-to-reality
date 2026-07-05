
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

async function initApp() {
    setupNavigation();
    await loadLobbyData();
}

function setupNavigation() {
    const links = document.querySelectorAll('#nav-links a');
    links.forEach(link => {
        link.addEventListener('click', async (e) => {
            e.preventDefault();
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const target = link.getAttribute('data-target');
            await navigateTo(target);
        });
    });
}

async function navigateTo(target) {
    const mainContent = document.getElementById('main-content');
    
    if (target === 'lobby') {
        document.querySelectorAll('.view').forEach(v => v.remove());
        
        mainContent.innerHTML = `
            <div id="lobby" class="view active-view">
                <header class="hero">
                    <h1>The Digital Museum</h1>
                    <p>2 Years of AI/ML/GenAI Learners</p>
                </header>
                <section class="stats-container" id="stats-container"></section>
            </div>
        `;
        await loadLobbyData();
        return;
    }

    // Dynamic Hall Loading
    let fileMap = {
        'hall-1': 'museum/hall-01-the-beginning.md',
        'hall-2': 'museum/hall-02-ai-landscape-2024.md'
    };

    if (fileMap[target]) {
        const markdown = await DataLoader.fetchMarkdown(fileMap[target]);
        renderMarkdownView(target, markdown);
    }
}

async function loadLobbyData() {
    const stats = await DataLoader.fetchJSON('data/statistics.json');
    if (!stats) return;

    const container = document.getElementById('stats-container');
    if(container) {
        container.innerHTML = `
            <div class="stat-card">
                <div class="stat-value">${stats.total_messages}</div>
                <div>Messages</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${stats.total_members}</div>
                <div>Members</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">2</div>
                <div>Years</div>
            </div>
        `;
    }
}

function renderMarkdownView(id, markdown) {
    const mainContent = document.getElementById('main-content');
    document.querySelectorAll('.view').forEach(v => v.remove());

    // Simple markdown parsing for demo purposes
    let html = markdown
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^- (.*$)/gim, '<ul><li>$1</li></ul>')
        .replace(/<\/ul>\n<ul>/gim, '')
        .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>');

    mainContent.innerHTML = `
        <div id="${id}" class="view active-view hall-content">
            ${html}
        </div>
    `;
}
