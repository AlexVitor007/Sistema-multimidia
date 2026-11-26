// Grade compartilhada com os demais módulos.
function grid(c) { let g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.strokeStyle = '#26374d'; g.lineWidth = 1; for (let x = 0; x < c.width; x += 40) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, c.height);
    g.stroke();
} for (let y = 0; y < c.height; y += 26) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(c.width, y);
    g.stroke();
} return g; }
// Compatibilidade com a navegação e a inicialização existentes.
// A animação agora é um GIF carregado por medias.js.
let stage = 0;
function drawDigital() {}
function stopStages() {}
function step(n) {}
function animateStages() {}
