document.addEventListener("DOMContentLoaded", () => {
    // 1. Animación de iconos .tech-icon
    const icons = document.querySelectorAll('.tech-icon');
    icons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            icon.style.transition = "0.3s";
            icon.style.fontSize = "55px";
        });
        icon.addEventListener('mouseleave', () => {
            icon.style.fontSize = "40px";
        });
    });

    // 2. Lógica para el Átomo SVG
    const atomContainer = document.querySelector('.atom-svg');
    const animations = document.querySelectorAll('animateMotion');

    if (atomContainer) {
        atomContainer.addEventListener('mouseenter', () => {
            animations.forEach(anim => anim.pauseElement());
        });
        atomContainer.addEventListener('mouseleave', () => {
            animations.forEach(anim => anim.unpauseElement());
        });
    }

    // 3. Escala de logos del átomo
    const techLogos = document.querySelectorAll('.tech-logo');
    techLogos.forEach(logo => {
        logo.addEventListener('mouseenter', () => {
            logo.style.transform = "translate(-50%, -50%) scale(1.5)";
            logo.style.transition = "0.3s";
        });
        logo.addEventListener('mouseleave', () => {
            logo.style.transform = "translate(-50%, -50%) scale(1)";
        });
    });

    // 4. Lógica de Modales (Login / Registro)
    const loginBox = document.getElementById('login-box');
    const registerBox = document.getElementById('register-box');
    const showRegister = document.getElementById('show-register');
    const showLogin = document.getElementById('show-login');

    if (showRegister) {
        showRegister.addEventListener('click', (e) => {
            e.preventDefault();
            loginBox.classList.add('hidden');
            registerBox.classList.remove('hidden');
        });
    }

    if (showLogin) {
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            registerBox.classList.add('hidden');
            loginBox.classList.remove('hidden');
        });
    }

    // --- NOTA: LA LÓGICA DE CONTACTO SE HA ELIMINADO DE AQUÍ ---
    // Esto evita que se guarde doble, ya que tu HTML ya tiene su propio script de envío.
});

// Funciones globales para el modal
function abrirModal() {
    const modal = document.getElementById('modalLogin');
    const loginBox = document.getElementById('login-box');
    const registerBox = document.getElementById('register-box');

    if (modal) {
        modal.style.display = 'flex';
        if (loginBox) loginBox.classList.remove('hidden');
        if (registerBox) registerBox.classList.add('hidden');
    }
}

function cerrarModal() {
    const modal = document.getElementById('modalLogin');
    if (modal) modal.style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('modalLogin');
    if (event.target == modal) cerrarModal();
}







