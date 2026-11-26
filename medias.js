// Imagens, áudios e vídeo
// Mostra um arquivo da pasta media, sem botão de envio.
function slot(parent, id, title, type, path) {
    const wrap = document.createElement('div');
    wrap.className = 'slot';
    if (title) {
        const heading = document.createElement('h3');
        heading.textContent = title;
        wrap.append(heading);
    }
    const message = document.createElement('p');
    message.className = 'empty';
    message.textContent = 'Arquivo ainda não disponível.';
    const player = document.createElement(type === 'image' ? 'img' : type);
    player.id = id;
    player.hidden = true;
    if (type === 'image')
        player.alt = title || path;
    else {
        player.controls = true;
        player.preload = 'metadata';
    }
    player.addEventListener(type === 'image' ? 'load' : 'loadedmetadata', () => {
        player.hidden = false;
        message.hidden = true;
    });
    player.addEventListener('error', () => {
        player.hidden = true;
        message.hidden = false;
    });
    wrap.append(message, player);
    $(parent).append(wrap);
    player.src = 'media/' + path;
}
slot('vector-frequency', 'vf', '', 'image', 'frequencia.svg');
slot('vector-amplitude', 'va', '', 'image', 'amplitude.svg');
[['microfone', 'Microfone', 'Converte vibrações em sinais elétricos.'], ['fone', 'Fones de ouvido', 'Convertem sinais elétricos em som.'], ['gravador', 'Gravador', 'Captura e armazena áudio.']].forEach(([id, n, d]) => { let el = document.createElement('div'); el.className = 'card'; el.id = 'holder-' + id; el.innerHTML = `<h3>${n}</h3><p>${d}</p>`; $('photos').append(el); slot(el.id, 'photo-' + id, '', 'image', id + '.png'); });
slot('recordings', 'original', 'Gravação original', 'audio', 'original.wav');
slot('recordings', 'tratado', 'Gravação tratada', 'audio', 'tratado.wav');
slot('formatAudio', 'wav', 'WAV PCM', 'audio', 'amostra.wav');
slot('formatAudio', 'mp320', 'MP3 320 kbps', 'audio', 'amostra320.mp3');
slot('samplingAudio', 'refpcm', '44,1 kHz / 16 bits', 'audio', 'amostra.wav');
slot('samplingAudio', 'lowrate', '8 kHz / 16 bits', 'audio', 'amostragem8k.wav');
slot('samplingAudio', 'lowbits', '44,1 kHz / 8 bits', 'audio', 'quantizacao8.wav');
slot('formatAudio', 'mp128', 'MP3 128 kbps', 'audio', 'amostra128.mp3');
slot('formatAudio', 'mp32', 'MP3 32 kbps', 'audio', 'amostra32.mp3');
slot('videoSlot', 'groupVideo', '', 'video', 'video.mp4');
slot('digitalGif', 'digitalAnimation', '', 'image', 'digitalizacao.gif');
$('digitalAnimation').style.width = '100%';
$('digitalAnimation').style.height = 'auto';
$('digitalAnimation').style.borderRadius = '8px';
$('digitalAnimation').alt = 'Animação das quatro etapas da digitalização do áudio';
slot('midiImage', 'pianoImage', '', 'image', 'piano.png');
$('pianoImage').style.width = '100%';
$('pianoImage').style.height = 'auto';
$('pianoImage').style.borderRadius = '8px';
slot('midiWav', 'rendered', 'Ouça a composição', 'audio', 'composicao.wav');
// Informe o tamanho em KB após exportar cada arquivo. Exemplo: 250.5.
const fileSizes = [
    ['WAV PCM', 742],
    ['MP3 320 kbps', 338],
    ['MP3 128 kbps', 135],
    ['MP3 32 kbps', 33.7]
];
for (const [name, size] of fileSizes) {
    const line = document.createElement('p');
    line.textContent = name + ': ' + (size === null ? '—' : size.toLocaleString('pt-BR') + ' KB');
    $('fileSizes').append(line);
}
