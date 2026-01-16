const audioFiles = [...Array(68)].map((_, index) => {
    const str = `${index+1}`.padStart(2, '0');
    return `assets/${str}.mp3`;
});

let audioPlayer;

function drawCanvas(clicked) {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.moveTo(50, 150);
    ctx.lineTo(200, 200);
    ctx.lineTo(350, 150);
    ctx.lineTo(350, 250);
    ctx.lineTo(200, 300);
    ctx.lineTo(50, 250);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#333';
    ctx.beginPath();
    ctx.moveTo(50, 150);
    ctx.lineTo(200, 100);
    ctx.lineTo(350, 150);
    ctx.lineTo(200, 200);
    ctx.lineTo(50, 150);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    if (clicked) {
        ctx.ellipse(200, 150, 90, 40, 0, 0, 2 * Math.PI);
    } else {
        ctx.ellipse(200, 140, 90, 40, 0, 0, 2 * Math.PI);
    }
    ctx.closePath();
    ctx.fill();
}

document.addEventListener('DOMContentLoaded', () => {
    drawCanvas();
    audioPlayer = document.getElementById('audioPlayer');

    document.getElementById('canvas').addEventListener('pointerdown', () => {
        drawCanvas(true);
        playRandomSugoi();
    });
    document.getElementById('canvas').addEventListener('pointerup', () => {
        window.setTimeout(() => drawCanvas(false), 100);
    });
});

function playRandomSugoi() {
    if (!audioPlayer.paused) {
        audioPlayer.pause();
        audioPlayer.currentTime = 0;
    }

    audioPlayer.src = audioFiles[Math.floor(Math.random() * audioFiles.length)];
    audioPlayer.play();
}
