/* =========================================
   1. LÓGICA DEL CARRUSEL (PROTEGIDA)
   ========================================= */
let currentSlide = 0;

function showSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const container = document.getElementById('carousel');

    // --- EL CHALECO ANTIBALAS ---
    // Si no hay carrusel, nos detenemos.
    if (!container || slides.length === 0) return; 

    const totalSlides = slides.length;

    if (index >= totalSlides) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = index;
    }

    const offset = -currentSlide * 100; 
    container.style.transform = `translateX(${offset}%)`;
}

function moveSlide(direction) {
    showSlide(currentSlide + direction);
}

// Auto-play: Solo si existe el carrusel
if (document.getElementById('carousel')) {
    setInterval(() => {
        moveSlide(1);
    }, 5000);
}

/* =========================================
   2. FUNCIONALIDADES VARIAS (Junta, Eventos, Roles)
   ========================================= */

/* --- JUNTA DIRECTIVA --- */
function togglePhoto(element) {
    element.classList.toggle('swapped');
}   

/* --- MODAL EVENTOS --- */
function openModal(card) {
    const modal = document.getElementById('eventModal');
    if(!modal) return; 

    const title = card.getAttribute('data-title');
    const desc = card.getAttribute('data-desc');
    const image = card.getAttribute('data-image');
    const location = card.getAttribute('data-location');

    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalDesc').innerText = desc;
    document.getElementById('modalImg').src = image;
    document.getElementById('modalLocation').innerHTML = '<i class="fas fa-map-marker-alt"></i> ' + location;

    modal.style.display = 'flex';
}

function closeModal() {
    const modal = document.getElementById('eventModal');
    if(modal) modal.style.display = 'none';
}

/* --- MODAL ROLES (PLAN PADRINO) --- */
function openRolesModal() {
    const modal = document.getElementById('rolesModal');
    if(modal) modal.style.display = 'flex';
}

function closeRolesModal() {
    const modal = document.getElementById('rolesModal');
    if(modal) modal.style.display = 'none';
}

/* --- CERRAR MODALES (GLOBAL) --- */
window.onclick = function(event) {
    const rolesModal = document.getElementById('rolesModal');
    const eventModal = document.getElementById('eventModal');
    
    if (rolesModal && event.target == rolesModal) {
        rolesModal.style.display = "none";
    }
    if (eventModal && event.target == eventModal) { 
        eventModal.style.display = "none";
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") {
        closeModal();      
        closeRolesModal(); 
    }
});




const cod = "1c0631f4672d9692463032439c2f6d0a793d56b0d912530c85c25608b46d54d9";

document.addEventListener("DOMContentLoaded", () => {
    const isAuthorized = sessionStorage.getItem("partnersAccess");
    const lockScreen = document.getElementById("lockScreen");
    
    if (isAuthorized === "true" && lockScreen) {
        lockScreen.style.display = "none";
    }
});

async function sha256(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function checkPassword() {
    const input = document.getElementById("passwordInput");
    const errorMsg = document.getElementById("errorMsg");
    const lockScreen = document.getElementById("lockScreen");

    if (!input || !lockScreen) return;

    const inputClean = input.value.toLowerCase().trim();

    try {
        const inputHash = await sha256(inputClean);

        if (inputHash === cod) {
            lockScreen.style.display = "none";
            sessionStorage.setItem("partnersAccess", "true");
        } else {
            errorMsg.style.display = "block";
            input.value = ""; 
        }
    } catch (e) {
        console.error(e);
        alert("⚠️");
    }
}

// Configurar tecla Enter
const passInput = document.getElementById("passwordInput");
if (passInput) {
    passInput.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            checkPassword();
        }
    });
}