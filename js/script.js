async function loadData() {
    const response = await fetch('data/content.json');
    const data = await response.json();

    const servicesGrid = document.getElementById('services-grid');
    if (servicesGrid) {
        data.services.forEach(service => {
            const card = document.createElement('div');
            card.className = 'service-card';
            card.innerHTML = `
                <h3>${service.title}</h3>
                <p>${service.description}</p>
            `;
            servicesGrid.appendChild(card);
        });
    }

    const programContainer = document.getElementById('program-container');
    if (programContainer) {
        programContainer.innerHTML = `
            <h3>${data.program.name}</h3>
            <p>${data.program.description}</p>
            <a href="${data.program.siteLink}" target="_blank">Перейти на сайт программы →</a>
        `;
    }

    const studentCard = document.getElementById('student-card');
    if (studentCard) {
        const cw1Link = data.student.cw1 && data.student.cw1 !== '-' 
            ? `<a href="${data.student.cw1}" target="_blank">Контрольная 1</a>` 
            : '<span>Контрольная 1</span>';
        const cw2Link = data.student.cw2 && data.student.cw2 !== '-' 
            ? `<a href="${data.student.cw2}" target="_blank">Контрольная 2</a>` 
            : '<span>Контрольная 2</span>';
        
        studentCard.innerHTML = `
            <img src="${data.student.photo}" alt="${data.student.fullName}">
            <h3>${data.student.fullName}</h3>
            <p class="role">Студент</p>
            <a href="mailto:${data.student.email}" class="email">${data.student.email}</a>
            <div class="links">
                ${cw1Link}
                ${cw2Link}
            </div>
        `;
    }

    const directorCard = document.getElementById('director-card');
    if (directorCard) {
        directorCard.innerHTML = `
            <img src="${data.program.director.photo}" alt="${data.program.director.fullName}">
            <h3>${data.program.director.fullName}</h3>
            <p class="role">Руководитель программы</p>
            <a href="mailto:${data.program.director.email}" class="email">${data.program.director.email}</a>
            <div class="links">
                <a href="${data.program.director.pageLink}" target="_blank">Страница</a>
            </div>
        `;
    }

    const managerCard = document.getElementById('manager-card');
    if (managerCard) {
        managerCard.innerHTML = `
            <img src="${data.program.manager.photo}" alt="${data.program.manager.fullName}">
            <h3>${data.program.manager.fullName}</h3>
            <p class="role">Менеджер программы</p>
            <a href="mailto:${data.program.manager.email}" class="email">${data.program.manager.email}</a>
            <div class="links">
                <a href="${data.program.manager.pageLink}" target="_blank">Страница</a>
            </div>
        `;
    }
}

loadData();
function setupAnchorClickHighlight() {
    const anchorLinks = document.querySelectorAll('.anchor-link[href^="#section"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            anchorLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

if (document.querySelector('.anchor-nav')) {
    setupAnchorClickHighlight();
}