const audio = new Audio('files/bgaudio.mp3');
audio.volume = 0.45;

audio.addEventListener('ended', () => {
    document.getElementById('play').src = '/files/play.png';
});

function hideOverlay() {
    const overlay = document.querySelector('.overlay');
    const mainContent = document.querySelector('main');

    if (overlay.classList.contains('is-hiding')) return;

    audio.play();

    overlay.classList.add('is-hiding');
    mainContent.style.display = 'block';

    overlay.addEventListener('transitionend', () => {
        overlay.style.display = 'none';
    }, { once: true });
}

let toastTimer;

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

function discord() {
    const id = '490557374893916174';
    navigator.clipboard.writeText(id)
        .then(() => showToast('Copied user ID to clipboard!'))
        .catch(() => showToast('Could not copy. My ID: ' + id));
}

function muteplay() {
    const przycisk = document.getElementById('play');
    
    if (audio.paused) {
        audio.play();
        przycisk.src = "/files/pause.png";
    } else {
        audio.pause();
        przycisk.src = "/files/play.png";
    }
}

function setVolume(val) {
    audio.volume = val
}
