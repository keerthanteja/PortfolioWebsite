// 1. Matrix Background Logic
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = "010101ACCESSGRANTEDDECRYPTING";
const drops = Array(Math.floor(canvas.width / 20)).fill(1);

function drawMatrix() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#00FF41";
    ctx.font = "15px monospace";
    drops.forEach((y, i) => {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * 20, y * 20);
        if (y * 20 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    });
}
setInterval(drawMatrix, 50);

// 2. System Entry Logic
function enterSystem() {
    const lock = document.getElementById('access-screen');
    const main = document.getElementById('main-interface');
    lock.style.opacity = '0';
    setTimeout(() => {
        lock.style.display = 'none';
        main.style.display = 'block';
        startTypewriter();
    }, 600);
}

// 3. Section Navigation
function showSection(id) {
    document.querySelectorAll('.content-node').forEach(node => {
        node.style.display = 'none';
    });
    document.getElementById(id).style.display = 'block';
}

// 4. Typewriter Intro
function startTypewriter() {
    const text = "Authentication Successful. Keerthan_OS v2.0 Online... Decrypting profile.";
    let i = 0;
    const typeField = document.getElementById("typewriter");
    typeField.innerHTML = ""; 
    function type() {
        if (i < text.length) {
            typeField.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 50);
        }
    }
    type();
}