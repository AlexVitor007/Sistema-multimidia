// Gerador de sons e calculadora PCM
let ac, nodes = [];
function stopSound() { nodes.forEach(n => { try {
    n.stop();
}
catch (e) { } }); nodes = []; if ($('midiStatus'))
    $('midiStatus').textContent = 'Sequência MIDI pronta para reprodução.'; }
async function context() { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); await ac.resume(); return ac; }
function osc(f, type, a, t, d) { let o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + .02); g.gain.setValueAtTime(a, t + d - .04); g.gain.linearRampToValueAtTime(0, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d); nodes.push(o); }
function waveValue(t, type) { let p = ((t / (2 * Math.PI)) % 1 + 1) % 1; return type === 'sine' ? Math.sin(t) : type === 'square' ? (p < .5 ? 1 : -1) : type === 'triangle' ? 1 - 4 * Math.abs(p - .5) : 2 * p - 1; }
function drawWave() { let c = $('wave'), g = grid(c), f = +$('freq').value, a = +$('amp').value; $('freqOut').textContent = f + ' Hz'; $('ampOut').textContent = a + '%'; g.beginPath(); g.strokeStyle = '#c6f36b'; g.lineWidth = 2; for (let x = 0; x < c.width; x++) {
    let y = 130 - waveValue(x / c.width * .01 * f * 2 * Math.PI, $('shape').value) * a;
    x ? g.lineTo(x, y) : g.moveTo(x, y);
} g.stroke(); }
['freq', 'amp', 'shape'].forEach(id => $(id).oninput = drawWave);
function preset(f) { $('freq').value = f; drawWave(); }
async function playTone() { try {
    stopSound();
    await context();
    osc(+$('freq').value, $('shape').value, +$('amp').value / 1000, ac.currentTime + .03, 2);
}
catch (e) {
    alert('Áudio não disponível neste navegador.');
} }
function calc() { let n = Math.max(0, +$('duration').value) * +$('sampleRate').value * +$('bits').value * +$('channels').value / 8 / 1e6; $('size').textContent = n.toLocaleString('pt-BR', { maximumFractionDigits: 3 }) + ' MB'; }
['duration', 'sampleRate', 'bits', 'channels'].forEach(id => $(id).oninput = calc);
calc();
