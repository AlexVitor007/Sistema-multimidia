// A composição é exibida como PNG e reproduzida em WAV pelo medias.js.
// Funções mantidas para compatibilidade com chamadas de outras seções.
function drawPiano() {}
function playMidi() {
    const player = document.getElementById('rendered');
    if (player) player.play().catch(() => {});
}
