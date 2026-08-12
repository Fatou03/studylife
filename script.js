// Application State
let currentUser = {
    name: 'Jean Dupont',
    email: 'jean.dupont@etudiant.univ.fr'
};

let appData = {
    courses: [
        {
            id: 1,
            name: 'Mathématiques',
            code: 'MATH101',
            teacher: 'Prof. Martin Dubois',
            schedule: 'Lundi 9h-11h, Mercredi 14h-16h',
            resources: []
        },
        {
            id: 2,
            name: 'Physique',
            code: 'PHYS201',
            teacher: 'Prof. Sophie Laurent',
            schedule: 'Mardi 10h-12h, Jeudi 8h-10h',
            resources: []
        },
        {
            id: 3,
            name: 'Informatique',
            code: 'INFO301',
            teacher: 'Prof. Pierre Martin',
            schedule: 'Vendredi 14h-17h',
            resources: []
        }
    ],
    grades: [
        {
            id: 1,
            subject: 'Mathématiques',
            grade: 16,
            coefficient: 3,
            date: '2024-11-10',
            type: 'Examen'
        },
        {
            id: 2,
            subject: 'Physique',
            grade: 16,
            coefficient: 2,
            date: '2024-11-08',
            type: 'TP'
        },
        {
            id: 3,
            subject: 'Anglais',
            grade: 18,
            coefficient: 2,
            date: '2024-11-05',
            type: 'Oral'
        },
        {
            id: 4,
            subject: 'Histoire',
            grade: 12,
            coefficient: 1,
            date: '2024-11-03',
            type: 'Devoir'
        }
    ],
    assignments: [
        {
            id: 1,
            title: 'Rapport de Physique',
            description: 'Analyse des forces en mécanique',
            subject: 'Physique',
            dueDate: '2024-11-18',
            priority: 'high',
            status: 'pending',
            completed: false
        },
        {
            id: 2,
            title: 'Exercices Mathématiques',
            description: 'Chapitre 5 - Dérivées',
            subject: 'Mathématiques',
            dueDate: '2024-11-20',
            priority: 'medium',
            status: 'pending',
            completed: false
        },
        {
            id: 3,
            title: 'Projet Informatique',
            description: 'Application web en JavaScript',
            subject: 'Informatique',
            dueDate: '2024-11-25',
            priority: 'high',
            status: 'pending',
            completed: false
        }
    ],
    contacts: [
        {
            id: 1,
            name: 'Prof. Martin Dubois',
            role: 'Enseignant',
            subject: 'Mathématiques',
            email: 'm.dubois@univ.fr',
            phone: '01 23 45 67 89',
            type: 'teacher'
        },
        {
            id: 2,
            name: 'Prof. Sophie Laurent',
            role: 'Enseignant',
            subject: 'Physique',
            email: 's.laurent@univ.fr',
            phone: '01 23 45 67 90',
            type: 'teacher'
        },
        {
            id: 3,
            name: 'Marie Durand',
            role: 'Étudiant',
            subject: 'L2 Informatique',
            email: 'm.durand@etudiant.univ.fr',
            phone: '06 12 34 56 78',
            type: 'student'
        }
    ],
    projects: [
        {
            id: 1,
            name: 'Application Mobile',
            description: 'Développement d\'une app de gestion de tâches',
            status: 'in-progress',
            progress: 65,
            members: [
                { name: 'Jean Dupont' },
                { name: 'Marie Martin' },
                { name: 'Paul Durand' }
            ],
            dueDate: '2024-12-15'
        },
        {
            id: 2,
            name: 'Recherche en Physique',
            description: 'Étude sur les ondes électromagnétiques',
            status: 'pending',
            progress: 25,
            members: [
                { name: 'Jean Dupont' },
                { name: 'Sophie Blanc' }
            ],
            dueDate: '2024-12-20'
        }
    ],
    attendance: {
        totalClasses: 120,
        attended: 110,
        absences: 10,
        tardiness: 3
    },
    attendanceRecords: [],
    forumTopics: []
};

// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const contentSections = document.querySelectorAll('.content-section');
const pageTitle = document.getElementById('page-title');
const menuToggle = document.querySelector('.menu-toggle');
const sidebar = document.querySelector('.sidebar');

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeModals();
    renderDashboard();
    renderCourses();
    renderGrades();
    renderAssignments();
    renderDirectory();
    renderProjects();
    renderAttendance();
    initializeAvatars();
    setupEventListeners();
});

// Navigation
function initializeNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('data-section');
            switchSection(targetSection);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Close sidebar on mobile
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }
        });
    });
    
    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
}

function switchSection(sectionName) {
    // Hide all sections
    contentSections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update page title
    const titles = {
        'dashboard': 'Tableau de bord',
        'courses': 'Mes Cours',
        'grades': 'Notes & Résultats',
        'assignments': 'Devoirs & Examens',
        'directory': 'Annuaire',
        'projects': 'Projets de Groupe',
        'forum': 'Forum d\'Entraide',
        'attendance': 'Suivi d\'Assiduité'
    };
    
    pageTitle.textContent = titles[sectionName] || 'StudyLife';
}

// Dashboard Functions
function renderDashboard() {
    updateDashboardStats();
    renderUpcomingEvents();
    renderRecentGrades();
}

function updateDashboardStats() {
    const totalCourses = appData.courses.length;
    const averageGrade = calculateAverageGrade();
    const pendingAssignments = appData.assignments.filter(a => !a.completed).length;
    const upcomingExams = 2; // Mock data
    
    // Update stat cards
    const statCards = document.querySelectorAll('.stat-card');
    if (statCards[0]) {
        statCards[0].querySelector('h3').textContent = totalCourses;
    }
    if (statCards[1]) {
        statCards[1].querySelector('h3').textContent = `${averageGrade}/20`;
    }
    if (statCards[2]) {
        statCards[2].querySelector('h3').textContent = pendingAssignments;
    }
    if (statCards[3]) {
        statCards[3].querySelector('h3').textContent = upcomingExams;
    }
}

function calculateAverageGrade() {
    if (appData.grades.length === 0) return 0;
    
    let totalPoints = 0;
    let totalCoefficients = 0;
    
    appData.grades.forEach(grade => {
        totalPoints += grade.grade * grade.coefficient;
        totalCoefficients += grade.coefficient;
    });
    
    return (totalPoints / totalCoefficients).toFixed(1);
}

function renderUpcomingEvents() {
    const eventList = document.querySelector('.event-list');
    if (!eventList) return;
    
    const upcomingEvents = [
        {
            date: '15 Nov',
            title: 'Examen Mathématiques',
            details: 'Salle A101 - 14h00'
        },
        {
            date: '18 Nov',
            title: 'Projet Informatique',
            details: 'Remise du rapport'
        },
        {
            date: '20 Nov',
            title: 'TP Physique',
            details: 'Laboratoire B205 - 10h00'
        }
    ];
    
    eventList.innerHTML = upcomingEvents.map(event => `
        <div class="event-item">
            <div class="event-date">${event.date}</div>
            <div class="event-details">
                <h4>${event.title}</h4>
                <p>${event.details}</p>
            </div>
        </div>
    `).join('');
}

function renderRecentGrades() {
    const gradeList = document.querySelector('.grade-list');
    if (!gradeList) return;
    
    const recentGrades = appData.grades.slice(-3).reverse();
    
    gradeList.innerHTML = recentGrades.map(grade => {
        const gradeClass = getGradeClass(grade.grade);
        return `
            <div class="grade-item">
                <span class="subject">${grade.subject}</span>
                <span class="grade ${gradeClass}">${grade.grade}/20</span>
            </div>
        `;
    }).join('');
}

function getGradeClass(grade) {
    if (grade >= 16) return 'excellent';
    if (grade >= 14) return 'good';
    if (grade >= 10) return 'average';
    return 'poor';
}

// Courses Functions
function renderCourses() {
    const coursesGrid = document.querySelector('.courses-grid');
    if (!coursesGrid) return;
    
    coursesGrid.innerHTML = appData.courses.map(course => `
        <div class="course-card">
            <div class="course-header">
                <h3>${course.name}</h3>
                <span class="course-code">${course.code}</span>
            </div>
            <p class="course-teacher">${course.teacher}</p>
            <p class="course-schedule">${course.schedule}</p>
            <div class="course-actions">
                <button class="btn btn-sm" onclick="viewCourseResources(${course.id})">Voir les ressources</button>
                <button class="btn btn-sm" onclick="viewSchedule(${course.id})">Emploi du temps</button>
            </div>
        </div>
    `).join('');
}

function viewCourseResources(courseId) {
    const course = appData.courses.find(c => c.id === courseId);
    if (course) {
        alert(`Ressources pour ${course.name}:\n- Cours magistral\n- Exercices\n- Annales d'examens`);
    }
}

function viewSchedule(courseId) {
    const course = appData.courses.find(c => c.id === courseId);
    if (course) {
        alert(`Emploi du temps pour ${course.name}:\n${course.schedule}`);
    }
}

// Grades Functions
function renderGrades() {
    renderGradesTable();
    renderGradesChart();
    updateAverageDisplay();
}

function renderGradesTable() {
    const tableBody = document.getElementById('gradesTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = appData.grades.map(grade => {
        const gradeClass = getGradeClass(grade.grade);
        return `
            <tr>
                <td>${grade.subject}</td>
                <td><span class="grade ${gradeClass}">${grade.grade}/20</span></td>
                <td>${grade.coefficient}</td>
                <td>${formatDate(grade.date)}</td>
                <td>${grade.type}</td>
            </tr>
        `;
    }).join('');
}

function renderGradesChart() {
    const canvas = document.getElementById('gradesChart');
    if (!canvas) return;

    // Gestion de la taille HiDPI (écrans Retina / écrans PC avec zoom)
    const dpr = window.devicePixelRatio || 1;
    const cssWidth = 600;
    const cssHeight = 260;
    if (canvas.width !== cssWidth * dpr || canvas.height !== cssHeight * dpr) {
        canvas.width = cssWidth * dpr;
        canvas.height = cssHeight * dpr;
        canvas.style.width = cssWidth + 'px';
        canvas.style.height = cssHeight + 'px';
    }

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssWidth, cssHeight);

    const grades = appData.grades.length > 0 ? [...appData.grades].reverse().slice(0, 8).reverse() : [];
    if (grades.length === 0) {
        ctx.fillStyle = '#7f8c8d';
        ctx.font = '14px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Aucune note enregistrée pour le moment', cssWidth / 2, cssHeight / 2);
        return;
    }

    const padding = { top: 30, right: 20, bottom: 50, left: 45 };
    const chartWidth = cssWidth - padding.left - padding.right;
    const chartHeight = cssHeight - padding.top - padding.bottom;

    // Axes
    ctx.strokeStyle = '#ecf0f1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, padding.top + chartHeight);
    ctx.lineTo(padding.left + chartWidth, padding.top + chartHeight);
    ctx.stroke();

    // Grille horizontale (0, 5, 10, 15, 20)
    ctx.strokeStyle = '#f1f2f6';
    ctx.fillStyle = '#95a5a6';
    ctx.font = '11px Segoe UI, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const levels = [0, 5, 10, 15, 20];
    levels.forEach(level => {
        const y = padding.top + chartHeight - (level / 20) * chartHeight;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(padding.left + chartWidth, y);
        ctx.stroke();
        ctx.fillText(level + '/20', padding.left - 6, y);
    });

    // Seuil de passage (10/20) en pointillé
    ctx.strokeStyle = 'rgba(231, 76, 60, 0.5)';
    ctx.setLineDash([4, 4]);
    const thresholdY = padding.top + chartHeight - (10 / 20) * chartHeight;
    ctx.beginPath();
    ctx.moveTo(padding.left, thresholdY);
    ctx.lineTo(padding.left + chartWidth, thresholdY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Positionnement des points
    const stepX = grades.length > 1 ? chartWidth / (grades.length - 1) : 0;
    const points = grades.map((grade, index) => {
        const x = padding.left + (grades.length > 1 ? index * stepX : chartWidth / 2);
        const y = padding.top + chartHeight - (Math.max(0, Math.min(20, grade.grade)) / 20) * chartHeight;
        return { x, y, grade };
    });

    // Zone de remplissage sous la courbe
    const gradient = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartHeight);
    gradient.addColorStop(0, 'rgba(102, 126, 234, 0.35)');
    gradient.addColorStop(1, 'rgba(102, 126, 234, 0.02)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(points[0].x, padding.top + chartHeight);
    points.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(points[points.length - 1].x, padding.top + chartHeight);
    ctx.closePath();
    ctx.fill();

    // Courbe
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    points.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();

    // Points et valeurs
    ctx.font = 'bold 11px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    points.forEach(p => {
        // Cercle extérieur blanc
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 6, 0, 2 * Math.PI);
        ctx.fill();

        // Cercle intérieur couleur
        ctx.fillStyle = p.grade.grade >= 10 ? '#667eea' : '#e74c3c';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, 2 * Math.PI);
        ctx.fill();

        // Valeur au-dessus du point
        ctx.fillStyle = '#2c3e50';
        ctx.fillText(p.grade.grade + '/20', p.x, p.y - 12);
    });

    // Labels des matières (axe X)
    ctx.fillStyle = '#7f8c8d';
    ctx.font = '10px Segoe UI, sans-serif';
    ctx.textBaseline = 'top';
    points.forEach(p => {
        const label = p.grade.subject && p.grade.subject.length > 8
            ? p.grade.subject.slice(0, 8) + '.'
            : (p.grade.subject || '');
        ctx.fillText(label, p.x, padding.top + chartHeight + 8);

        const dateLabel = p.grade.date ? formatDate(p.grade.date) : '';
        ctx.fillStyle = '#95a5a6';
        ctx.fillText(dateLabel, p.x, padding.top + chartHeight + 24);
        ctx.fillStyle = '#7f8c8d';
    });
}

function updateAverageDisplay() {
    const averageScore = document.querySelector('.average-score');
    if (averageScore) {
        averageScore.textContent = `${calculateAverageGrade()}/20`;
    }
}

// Assignments Functions
function renderAssignments() {
    const assignmentsList = document.getElementById('assignmentsList');
    if (!assignmentsList) return;
    
    assignmentsList.innerHTML = appData.assignments.map(assignment => {
        const statusClass = assignment.completed ? 'completed' : 
                           new Date(assignment.dueDate) < new Date() ? 'overdue' : 'pending';
        
        return `
            <div class="assignment-item ${statusClass}" data-filter="${statusClass}">
                <div class="assignment-info">
                    <h4>${assignment.title}</h4>
                    <p>${assignment.description}</p>
                    <span class="subject-tag">${assignment.subject}</span>
                </div>
                <div class="assignment-meta">
                    <span class="due-date">${formatDate(assignment.dueDate)}</span>
                    <span class="priority ${assignment.priority}">Priorité ${assignment.priority === 'high' ? 'haute' : assignment.priority === 'medium' ? 'moyenne' : 'basse'}</span>
                    <button class="btn btn-sm" onclick="toggleAssignment(${assignment.id})">
                        ${assignment.completed ? 'Marquer non terminé' : 'Marquer terminé'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    setupAssignmentFilters();
}

function setupAssignmentFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active filter
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter assignments
            const assignments = document.querySelectorAll('.assignment-item');
            assignments.forEach(assignment => {
                if (filter === 'all' || assignment.classList.contains(filter)) {
                    assignment.style.display = 'flex';
                } else {
                    assignment.style.display = 'none';
                }
            });
        });
    });
}

function toggleAssignment(assignmentId) {
    const assignment = appData.assignments.find(a => a.id === assignmentId);
    if (assignment) {
        assignment.completed = !assignment.completed;
        renderAssignments();
        updateDashboardStats();
    }
}

// Directory Functions
function renderDirectory() {
    setupDirectoryTabs();
    renderContacts('teachers');
    setupDirectorySearch();
}

function setupDirectoryTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.getAttribute('data-tab');
            
            // Update active tab
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Render contacts for selected tab
            renderContacts(tab);
        });
    });
}

function renderContacts(type) {
    const contactGrid = document.getElementById('contactGrid');
    if (!contactGrid) return;
    
    const filteredContacts = appData.contacts.filter(contact => {
        if (type === 'teachers') return contact.type === 'teacher';
        if (type === 'students') return contact.type === 'student';
        if (type === 'staff') return contact.type === 'staff';
        return true;
    });
    
    contactGrid.innerHTML = filteredContacts.map(contact => `
        <div class="contact-card">
            ${buildAvatar(contact.name, 'lg')}
            <h4>${contact.name}</h4>
            <p>${contact.subject || contact.role}</p>
            <div class="contact-info">
                <span><i class="fas fa-envelope"></i> ${contact.email}</span>
                <span><i class="fas fa-phone"></i> ${contact.phone}</span>
            </div>
        </div>
    `).join('');
}

function setupDirectorySearch() {
    const searchInput = document.getElementById('directorySearch');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const contactCards = document.querySelectorAll('.contact-card');
        
        contactCards.forEach(card => {
            const name = card.querySelector('h4').textContent.toLowerCase();
            const subject = card.querySelector('p').textContent.toLowerCase();
            
            if (name.includes(searchTerm) || subject.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Projects Functions
function renderProjects() {
    const projectsGrid = document.querySelector('.projects-grid');
    if (!projectsGrid) return;
    
    projectsGrid.innerHTML = appData.projects.map(project => `
        <div class="project-card">
            <div class="project-header">
                <h3>${project.name}</h3>
                <span class="project-status ${project.status}">
                    ${project.status === 'in-progress' ? 'En cours' : 
                      project.status === 'completed' ? 'Terminé' : 'En attente'}
                </span>
            </div>
            <p>${project.description}</p>
            <div class="project-members">
                ${project.members.slice(0, 3).map(member => buildAvatar(member.name, 'sm')).join('')}
                ${project.members.length > 3 ? `<span>+${project.members.length - 3}</span>` : ''}
            </div>
            <div class="project-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${project.progress}%"></div>
                </div>
                <span>${project.progress}%</span>
            </div>
            <div class="project-actions">
                <button class="btn btn-sm" onclick="viewProjectDetails(${project.id})">Voir détails</button>
                <button class="btn btn-sm" onclick="openProjectChat(${project.id})">Chat</button>
            </div>
        </div>
    `).join('');
}

function viewProjectDetails(projectId) {
    const project = appData.projects.find(p => p.id === projectId);
    if (project) {
        alert(`Détails du projet: ${project.name}\n\nDescription: ${project.description}\nStatut: ${project.status}\nProgrès: ${project.progress}%\nÉchéance: ${formatDate(project.dueDate)}`);
    }
}

function openProjectChat(projectId) {
    const project = appData.projects.find(p => p.id === projectId);
    if (project) {
        alert(`Chat du projet: ${project.name}\n\nFonctionnalité de chat en cours de développement...`);
    }
}

// Attendance Functions
function renderAttendance() {
    updateAttendanceStats();
    renderAttendanceCalendar();
}

function updateAttendanceStats() {
    const attendanceRate = Math.round((appData.attendance.attended / appData.attendance.totalClasses) * 100);
    
    const statCards = document.querySelectorAll('#attendance .stat-card');
    if (statCards[0]) {
        statCards[0].querySelector('h3').textContent = `${attendanceRate}%`;
    }
    if (statCards[1]) {
        statCards[1].querySelector('h3').textContent = appData.attendance.absences;
    }
    if (statCards[2]) {
        statCards[2].querySelector('h3').textContent = appData.attendance.tardiness;
    }
}

function renderAttendanceCalendar() {
    const calendar = document.getElementById('attendanceCalendar');
    if (!calendar) return;
    
    // Simple calendar representation
    calendar.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; text-align: center;">
            <div style="font-weight: bold;">Lun</div>
            <div style="font-weight: bold;">Mar</div>
            <div style="font-weight: bold;">Mer</div>
            <div style="font-weight: bold;">Jeu</div>
            <div style="font-weight: bold;">Ven</div>
            <div style="font-weight: bold;">Sam</div>
            <div style="font-weight: bold;">Dim</div>
            ${generateCalendarDays()}
        </div>
    `;
}

function generateCalendarDays() {
    let days = '';
    for (let i = 1; i <= 30; i++) {
        const isAbsent = Math.random() < 0.1; // 10% chance of absence
        const isLate = Math.random() < 0.05; // 5% chance of tardiness
        const dayClass = isAbsent ? 'background: #e74c3c; color: white;' : 
                        isLate ? 'background: #f39c12; color: white;' : 
                        'background: #27ae60; color: white;';
        
        days += `<div style="padding: 8px; border-radius: 4px; ${dayClass}">${i}</div>`;
    }
    return days;
}

// Modal Functions
function initializeModals() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close');
    
    // Close modal when clicking close button
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.style.display = 'none';
        });
    });
    
    // Close modal when clicking outside
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
    });
    
    // Setup form submissions
    setupModalForms();
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

function setupModalForms() {
    // Course form
    const courseForm = document.getElementById('courseForm');
    if (courseForm) {
        courseForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const newCourse = {
                id: appData.courses.length + 1,
                name: document.getElementById('courseName').value,
                code: document.getElementById('courseCode').value,
                teacher: document.getElementById('courseTeacher').value,
                schedule: document.getElementById('courseSchedule').value,
                resources: []
            };

            appData.courses.push(newCourse);
            renderCourses();
            updateDashboardStats();

            this.reset();
            document.getElementById('courseModal').style.display = 'none';

            showNotification('Cours ajouté avec succès!');
        });
    }

    // Grade form
    const gradeForm = document.getElementById('gradeForm');
    if (gradeForm) {
        gradeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const subjectRaw = document.getElementById('gradeSubject').value;
            const typeRaw = document.getElementById('gradeType').value;

            const newGrade = {
                id: appData.grades.length + 1,
                subject: subjectRaw,
                grade: parseFloat(document.getElementById('gradeValue').value),
                coefficient: parseInt(document.getElementById('gradeCoefficient').value, 10),
                date: document.getElementById('gradeDate').value,
                type: typeRaw
            };

            appData.grades.push(newGrade);
            renderGrades();
            renderRecentGrades();
            updateDashboardStats();

            this.reset();
            document.getElementById('gradeModal').style.display = 'none';

            showNotification('Note ajoutée avec succès!');
        });
    }

    // Assignment form
    const assignmentForm = document.getElementById('assignmentForm');
    if (assignmentForm) {
        assignmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const newAssignment = {
                id: appData.assignments.length + 1,
                title: document.getElementById('assignmentTitle').value,
                description: document.getElementById('assignmentDescription').value,
                subject: document.getElementById('assignmentSubject').value,
                dueDate: document.getElementById('assignmentDueDate').value,
                priority: document.getElementById('assignmentPriority').value,
                status: 'pending',
                completed: false
            };

            appData.assignments.push(newAssignment);
            renderAssignments();
            updateDashboardStats();

            this.reset();
            document.getElementById('assignmentModal').style.display = 'none';

            showNotification('Devoir ajouté avec succès!');
        });
    }

    // Project form
    const projectForm = document.getElementById('projectForm');
    if (projectForm) {
        projectForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const newProject = {
                id: appData.projects.length + 1,
                name: document.getElementById('projectName').value,
                description: document.getElementById('projectDescription').value,
                status: document.getElementById('projectStatus').value,
                progress: parseInt(document.getElementById('projectProgress').value, 10) || 0,
                members: [{ name: currentUser.name }],
                dueDate: document.getElementById('projectDueDate').value
            };

            appData.projects.push(newProject);
            renderProjects();

            this.reset();
            document.getElementById('projectModal').style.display = 'none';

            showNotification('Projet créé avec succès!');
        });
    }

    // Topic form
    const topicForm = document.getElementById('topicForm');
    if (topicForm) {
        topicForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const newTopic = {
                id: (appData.forumTopics.length + 1),
                title: document.getElementById('topicTitle').value,
                category: document.getElementById('topicCategory').value,
                content: document.getElementById('topicContent').value,
                author: currentUser.name,
                date: new Date().toISOString().split('T')[0],
                replies: 0
            };

            appData.forumTopics.push(newTopic);

            this.reset();
            document.getElementById('topicModal').style.display = 'none';

            showNotification('Sujet publié avec succès!');
        });
    }

    // Attendance form
    const attendanceForm = document.getElementById('attendanceForm');
    if (attendanceForm) {
        attendanceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const attendanceType = document.getElementById('attendanceType').value;
            const record = {
                id: (appData.attendanceRecords.length + 1),
                type: attendanceType,
                date: document.getElementById('attendanceDate').value,
                course: document.getElementById('attendanceCourse').value,
                reason: document.getElementById('attendanceReason').value
            };

            appData.attendanceRecords.push(record);

            if (attendanceType === 'absence') {
                appData.attendance.absences += 1;
                appData.attendance.totalClasses += 1;
            } else if (attendanceType === 'tardiness') {
                appData.attendance.tardiness += 1;
                appData.attendance.attended += 1;
                appData.attendance.totalClasses += 1;
            }

            updateAttendanceStats();

            this.reset();
            document.getElementById('attendanceModal').style.display = 'none';

            showNotification(attendanceType === 'absence' ? 'Absence enregistrée' : 'Retard enregistré');
        });
    }
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR');
}

// Avatars: génère initiales à partir d'un nom (ex: "Jean Dupont" -> "JD")
function getInitials(name) {
    if (!name) return '??';
    const clean = String(name).replace(/^(M\.|Mme|Prof\.|Dr\.|Pr\.)/i, '').trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '??';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Couleur d'avatar déterministe par nom (8 palettes)
function getNameColor(name) {
    if (!name) return '0';
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = ((hash << 5) - hash) + name.charCodeAt(i);
        hash |= 0;
    }
    return String(Math.abs(hash) % 8 + 1);
}

// Construit le HTML d'un avatar (taille: sm | md | lg)
function buildAvatar(name, size = 'md') {
    const initials = getInitials(name);
    const color = getNameColor(name);
    const safeName = (name || '').replace(/"/g, '&quot;');
    return `<div class="avatar avatar-${size}" data-name="${safeName}" data-color="${color}" title="${safeName}">${initials}</div>`;
}

// Applique les couleurs + initiales à tous les avatars statiques du DOM
function initializeAvatars() {
    document.querySelectorAll('.avatar').forEach(el => {
        const name = el.getAttribute('data-name') || '';
        if (!el.getAttribute('data-color')) {
            el.setAttribute('data-color', getNameColor(name));
        }
        if (!el.textContent.trim()) {
            el.textContent = getInitials(name);
        }
    });
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Event Listeners
function setupEventListeners() {
    // Responsive sidebar
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('active');
        }
    });
    
    // Notification click
    const notificationBell = document.querySelector('.notifications');
    if (notificationBell) {
        notificationBell.addEventListener('click', function() {
            showNotification('Vous avez 3 nouvelles notifications!');
        });
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Export functions for global access
window.openModal = openModal;
window.viewCourseResources = viewCourseResources;
window.viewSchedule = viewSchedule;
window.toggleAssignment = toggleAssignment;
window.viewProjectDetails = viewProjectDetails;
window.openProjectChat = openProjectChat;