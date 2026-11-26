// Pequeno oscilador da página inicial. Não é uma gravação de áudio.
function drawHomeWave() {
    const canvas = $('homeWave');
    const g = grid(canvas);
    const f = Number($('homeFreq').value);
    $('homeHz').textContent = f + ' Hz';
    g.strokeStyle = '#c6f36b';
    g.lineWidth = 3;
    g.beginPath();
    for (let x = 0; x < canvas.width; x++) {
        const y = canvas.height / 2 - Math.sin(x / canvas.width * .01 * f * 2 * Math.PI) * 65;
        if (x === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
    }
    g.stroke();
}
async function homeTone() {
    try {
        stopSound();
        await context();
        osc(Number($('homeFreq').value), 'sine', .07, ac.currentTime + .03, 2);
    } catch (erro) {
        alert('Não foi possível reproduzir o áudio.');
    }
}
$('homeFreq').addEventListener('input', drawHomeWave);
drawHomeWave();
