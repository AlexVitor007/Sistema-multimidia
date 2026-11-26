// Menu, cartões da página inicial e troca de módulos.
const $ = id => document.getElementById(id);
const modules = [
    ['home', 'Início', 'Visão geral'],
    ['sound', 'O que é o som?', 'Frequência, amplitude e equipamentos'],
    ['digital', 'Digitalização', 'Do sinal analógico aos dados'],
    ['lab', 'Laboratório', 'Experimente diferentes sons'],
    ['formats', 'Formatos', 'Compressão e armazenamento'],
    ['midi', 'Música MIDI', 'Notas e sintetizadores'],
    ['video', 'Áudio na prática', 'Vídeo e aplicações'],
    ['quiz', 'Quiz', 'Teste seus conhecimentos']
];
modules.forEach(([id, nome, descricao], i) => {
    $('nav').innerHTML += `<button id="nav-${id}" onclick="go('${id}')">${nome}</button>`;
    if (i > 0) {
        $('tiles').innerHTML += `<button class="card tile" onclick="go('${id}')"><span class="tile-number">0${i} / MÓDULO</span><span class="tile-arrow">↗</span><strong>${nome}</strong><p>${descricao}</p></button>`;
        const rodape = $(id).querySelector('.lesson-nav');
        rodape.innerHTML = `<button onclick="go('${modules[i-1][0]}')">← ${modules[i-1][1]}</button>` + (i < modules.length-1 ? `<button onclick="go('${modules[i+1][0]}')">${modules[i+1][1]} →</button>` : `<button onclick="go('home')">Voltar ao início</button>`);
    }
});
function go(id) {
    stopStages();
    stopSound();
    document.querySelectorAll('audio, video').forEach(player => player.pause());
    document.querySelectorAll('.page').forEach(page => page.hidden = page.id !== id);
    document.querySelectorAll('nav button').forEach(button => {
        button.classList.toggle('active', button.id === 'nav-' + id);
        if (button.id === 'nav-' + id) button.setAttribute('aria-current', 'page');
        else button.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
    if (id === 'digital') drawDigital();
    if (id === 'lab') drawWave();
    if (id === 'midi') drawPiano();
}
