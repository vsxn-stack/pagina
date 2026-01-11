/* --- VARIABLES GLOBALES Y LOADER --- */
let progress = 0;
const bar = document.getElementById("progress");
const percentText = document.getElementById("percent");
const loaderUI = document.getElementById("loader-ui");
const loginUI = document.getElementById("login-ui");

const loading = setInterval(() => {
    if (progress >= 100) {
        clearInterval(loading);
        percentText.textContent = "100%"; 
        loaderUI.style.transition = "opacity 0.5s ease";
        loaderUI.style.opacity = "0";
        setTimeout(() => {
            loaderUI.style.display = "none";
            if (loginUI) {
                loginUI.style.display = "block";
            }

            if (typeof iniciarCienpies === "function") {
                iniciarCienpies();
            }
        }, 500);
    } else {
        progress++;
        bar.style.width = progress + "%";
        percentText.textContent = progress + "%";
    }
}, 40);

/* --- LÓGICA UNIFICADA (DOM CONTENT LOADED) --- */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Elementos de Interfaz
    const loginBox = document.getElementById('login-box');
    const registerBox = document.getElementById('register-box');
    const showRegister = document.getElementById('show-register');
    const showLogin = document.getElementById('show-login');
    const modal = document.getElementById("modalLogin");
    const toast = document.getElementById('toast');
    const toastError = document.getElementById('toast-error');

    // --- FUNCIÓN GENÉRICA PARA DESCARGAS SEGURAS ---
    const ejecutarDescarga = (ruta, nombreArchivo) => {
        const link = document.createElement('a');
        link.href = ruta;
        link.download = nombreArchivo;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // 2. Eventos de Descarga para Proyectos
    const cardPOO = document.getElementById('descargar-poo');
    if (cardPOO) {
        cardPOO.addEventListener('click', (e) => {
            e.preventDefault(); e.stopPropagation();
            ejecutarDescarga('./INFORME_POO.docx', 'Informe_Inventario_POO.docx');
        });
    }

    const cardArduino = document.getElementById('descargar-arduino');
    if (cardArduino) {
        cardArduino.addEventListener('click', (e) => {
            e.preventDefault(); e.stopPropagation();
            ejecutarDescarga('./T2 - EDigital (2).docx', 'Informe_Estacionamiento_Arduino.docx'); 
        });
    }

    const cardBeklamer = document.getElementById('descargar-beklamer');
    if (cardBeklamer) {
        cardBeklamer.addEventListener('click', (e) => {
            e.preventDefault(); e.stopPropagation();
            ejecutarDescarga('./2025-2_ISC-Informe_Proyecto Final_Base de Datos (1).docx', 'Informe_Beklamer_BD.docx');
            setTimeout(() => {
                ejecutarDescarga('./PPT BASE DE DATOS EF.pptx', 'Presentacion_Beklamer_BD.pptx');
            }, 400);
        });
    }

    // 3. Alternar entre Login y Registro
    if (showRegister) {
        showRegister.addEventListener('click', () => {
            loginBox.style.transform = 'translateX(-100%)';
            loginBox.style.opacity = '0';
            setTimeout(() => {
                loginBox.style.display = 'none';
                registerBox.style.display = 'flex';
                setTimeout(() => {
                    registerBox.classList.remove('hidden');
                    registerBox.style.transform = 'translateX(0)';
                    registerBox.style.opacity = '1';
                }, 50);
            }, 400);
        });
    }

    if (showLogin) {
        showLogin.addEventListener('click', () => {
            registerBox.style.transform = 'translateX(100%)';
            registerBox.style.opacity = '0';
            setTimeout(() => {
                registerBox.style.display = 'none';
                loginBox.style.display = 'flex';
                setTimeout(() => {
                    loginBox.style.transform = 'translateX(0)';
                    loginBox.style.opacity = '1';
                }, 50);
            }, 400);
        });
    }

    // 4. Lógica de Registro (GMAIL Y MÁXIMO 12 CARACTERES)
    const btnSignUp = document.getElementById('btn-registro-sql'); 
    if (btnSignUp) {
        btnSignUp.addEventListener('click', async (e) => {
            e.preventDefault(); 
            
            const fullname = document.getElementById('reg-fullname')?.value.trim();
            const email = document.getElementById('reg-email')?.value.trim();
            const password = document.getElementById('reg-password')?.value;

            if (!fullname || !email || !password) {
                mostrarMensajeError('Por favor, llena todos los campos.');
                return; 
            }

            const regexGmail = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
            if (!regexGmail.test(email)) {
                mostrarMensajeError('Debes usar un correo @gmail.com');
                return;
            }

            if (password.length > 12) {
                mostrarMensajeError('La contraseña no puede tener más de 12 caracteres.');
                return;
            }

            try {
                const respuesta = await fetch('http://localhost:3000/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ fullname, email, password })
                });
                if (respuesta.ok) {
                    if (toast) {
                        toast.classList.add('show');
                        document.getElementById('reg-fullname').value = "";
                        document.getElementById('reg-email').value = "";
                        document.getElementById('reg-password').value = "";
                        setTimeout(() => toast.classList.remove('show'), 3000);
                    }
                } else {
                    mostrarMensajeError('Error al registrar usuario.');
                }
            } catch (error) {
                console.error("Error:", error);
                mostrarMensajeError('Error de conexión con el servidor.');
            }
        });
    }

    // 5. Lógica de Login
    const btnLoginSubmit = document.getElementById('btn-login-sql');
    if (btnLoginSubmit) {
        btnLoginSubmit.addEventListener('click', async (e) => {
            e.preventDefault();
            const userInput = document.getElementById('login-user').value;
            const passInput = document.getElementById('login-pass').value;
            if (!userInput || !passInput) {
                mostrarMensajeError('Llena todos los campos');
                return;
            }
            try {
                const respuesta = await fetch('http://localhost:3000/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ user: userInput, password: passInput })
                });
                const datos = await respuesta.json();
                if (respuesta.ok) {
                    localStorage.setItem('usuarioAutenticado', 'true');
                    if (toast) {
                        toast.innerHTML = '<i class="fas fa-check-circle"></i> Acceso concedido, entrando...';
                        toast.classList.add('show');
                        setTimeout(() => {
                            toast.classList.remove('show');
                            if (modal) modal.style.display = "none";
                            mostrarPortafolio(); 
                        }, 1500);
                    }
                } else {
                    mostrarMensajeError(datos.message || 'Credenciales incorrectas');
                }
            } catch (error) {
                console.error("Error en el fetch:", error);
            }
        });
    }

    // 6. Función auxiliar para errores de Toast
    function mostrarMensajeError(mensaje) {
        if (toastError) {
            const original = toastError.innerHTML;
            toastError.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${mensaje}`;
            toastError.classList.add('show');
            setTimeout(() => {
                toastError.classList.remove('show');
                setTimeout(() => { toastError.innerHTML = original; }, 500);
            }, 3000);
        }
    }

    // 7. Navegación y Scroll
    const btnInicio = document.getElementById('btn-inicio');
    if (btnInicio) {
        btnInicio.addEventListener('click', () => {
            localStorage.removeItem('usuarioAutenticado');
            mostrarPortafolio();
        });
    }

    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    window.scrollTo({ top: targetElement.offsetTop - 80, behavior: 'smooth' });
                }
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });

    // 8. LÓGICA PARA REGISTRO CON ICONOS SOCIALES
    // Buscamos los iconos dentro de la sección de registro
    const socialIcons = document.querySelectorAll('#register-box .social-icons i');
    socialIcons.forEach(icon => {
        icon.style.cursor = 'pointer'; // Asegura que se vea clickeable
        icon.addEventListener('click', () => {
            const plataforma = icon.classList.contains('fa-facebook') ? 'Facebook' :
                               icon.classList.contains('fa-discord') ? 'Discord' : 'LinkedIn';
            
            // Simulación de inicio de sesión social
            if (toast) {
                toast.innerHTML = `<i class="fab fa-${plataforma.toLowerCase()}"></i> Conectando con ${plataforma}...`;
                toast.classList.add('show');
                
                setTimeout(() => {
                    toast.classList.remove('show');
                    mostrarMensajeError(`El registro con ${plataforma} se habilitará tras configurar la API.`);
                }, 2000);
            }
        });
    });
});

/* --- OTRAS FUNCIONES --- */
const gestionarFormularioContacto = () => {
    const inputsContacto = document.querySelectorAll('#portfolio-section input, #portfolio-section textarea, #portfolio-section button[type="submit"]');
    const estaAutenticado = localStorage.getItem('usuarioAutenticado') === 'true';
    inputsContacto.forEach(input => {
        if (!estaAutenticado) {
            input.disabled = true;
            input.style.opacity = "0.5";
            input.style.cursor = "not-allowed";
            if(input.tagName === "BUTTON") input.innerText = "Login Requerido";
        } else {
            input.disabled = false;
            input.style.opacity = "1";
            input.style.cursor = "pointer";
            if(input.tagName === "BUTTON") input.innerText = "Enviar Mensaje";
        }
    });
};

const mostrarPortafolio = () => {
    const loginUI = document.getElementById('login-ui');
    const portfolioSection = document.getElementById('portfolio-section');
    history.pushState({ section: "portfolio" }, "Portfolio", "#portfolio");
    if (loginUI) loginUI.style.display = 'none'; 
    const canvas = document.querySelector('canvas');
    if (canvas) canvas.style.display = 'none'; 
    document.body.style.background = '#050a18';
    document.body.style.overflow = 'auto'; 
    if (portfolioSection) {
        portfolioSection.style.display = 'flex';
        portfolioSection.style.opacity = '0';
        gestionarFormularioContacto();
        setTimeout(() => {
            portfolioSection.style.transition = 'opacity 0.8s ease';
            portfolioSection.style.opacity = '1';
        }, 10);
    }
};

const volverAlCienpies = () => {
    const portfolioSection = document.getElementById('portfolio-section');
    const loginUI = document.getElementById('login-ui');
    if (portfolioSection) portfolioSection.style.display = 'none';
    if (loginUI) loginUI.style.display = 'block';
    const canvas = document.querySelector('canvas');
    if (canvas) canvas.style.display = 'block';
    document.body.style.background = 'linear-gradient(90deg, #000000, #7a7a7a)';
    document.body.style.overflow = 'hidden';
};

window.onpopstate = function(event) {
    if (event.state && event.state.section === "portfolio") {
        mostrarPortafolio();
    } else {
        volverAlCienpies();
    }
};