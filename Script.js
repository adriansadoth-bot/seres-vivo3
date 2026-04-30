/**
 * Lógica de Bioclasificador Pro
 * Estándar: ES6+ Modularity
 */

let currentSlide = 1;
const totalSlides = 5;

function updateUI() {
    document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
    document.getElementById(`slide-${currentSlide}`).classList.add('active');
    
    // Progreso
    const progress = ((currentSlide - 1) / (totalSlides - 1)) * 100;
    document.getElementById('progressBar').style.width = `${progress}%`;
    
    // Navegación
    document.getElementById('prevBtn').disabled = currentSlide === 1;
    document.getElementById('nextBtn').style.display = currentSlide === totalSlides ? 'none' : 'inline-block';
    
    // Etiquetas de sección
    const labels = ["Inicio", "Criterios", "Los 5 Reinos", "Dinámica", "Evaluación"];
    document.getElementById('lesson-part').innerText = labels[currentSlide - 1];
}

function nextSlide() { if (currentSlide < totalSlides) { currentSlide++; updateUI(); } }
function prevSlide() { if (currentSlide > 1) { currentSlide--; updateUI(); } }

// --- Sistema Drag & Drop ---
function allowDrop(ev) { ev.preventDefault(); }
function drag(ev) { ev.dataTransfer.setData("text", ev.target.id); }

function drop(ev) {
    ev.preventDefault();
    const id = ev.dataTransfer.getData("text");
    const element = document.getElementById(id);
    const zone = ev.target;
    
    if (zone.dataset.reino === element.dataset.target) {
        zone.appendChild(element);
        element.style.background = "#4caf50";
        showFeedback("¡Correcto!", "green");
    } else {
        showFeedback("Revisa sus características e inténtalo de nuevo.", "red");
    }
}

function showFeedback(msg, color) {
    const f = document.getElementById('gameFeedback');
    f.innerText = msg;
    f.style.color = color;
}

// --- Evaluación ---
function evaluateQuiz(event) {
    event.preventDefault();
    const q1 = document.getElementById('q1').value;
    const resultBox = document.getElementById('quizResult');
    
    if (q1 === "monera") {
        resultBox.innerHTML = "<h3>¡Excelente trabajo!</h3><p>Has dominado la clasificación biológica.</p>";
        resultBox.style.color = "green";
    } else {
        resultBox.innerHTML = "<h3>Sigue repasando</h3><p>Recuerda que Monera es el único reino procariota.</p>";
        resultBox.style.color = "red";
    }
}

// Accesibilidad de teclado
document.addEventListener('keydown', (e) => {
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") prevSlide();
});

window.onload = updateUI;