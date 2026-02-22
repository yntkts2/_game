window.onload = function () {

    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    // ===== LOAD ASSET =====
    const background = new Image();
    background.src = "background.png";

    const rumput = new Image();
    rumput.src = "rumput.png";

    const duri = new Image();
    duri.src = "duri.png";

    const charLari = new Image();
    charLari.src = "char-lari.png";

    const charLompat = new Image();
    charLompat.src = "char-lompat.png";

    const finish = new Image();
    finish.src = "finish.png";

    let cameraX = 0;
    let finishX = 3500;
    let gravity = 0.6;
    let gameRunning = true;

    const player = {
        x: 150,
        y: canvas.height - 250,
        width: 120,
        height: 120,
        dy: 0,
        jumping: false,
        image: charLari
    };

    let obstacles = [];

    function spawnObstacle() {
        obstacles.push({
            x: cameraX + canvas.width + Math.random() * 300,
            y: canvas.height - 170,
            width: 80,
            height: 80,
            scale: 0
        });
    }

    setInterval(spawnObstacle, 2000);

    document.getElementById("jumpButton").onclick = function () {
        if (!player.jumping) {
            player.dy = -15;
            player.jumping = true;
            player.image = charLompat;
        }
    };

    function update() {

        cameraX += 2; // lari pelan

        player.dy += gravity;
        player.y += player.dy;

        if (player.y >= canvas.height - 250) {
            player.y = canvas.height - 250;
            player.jumping = false;
            player.image = charLari;
        }

        obstacles.forEach(ob => {

            if (ob.scale < 1) ob.scale += 0.05;

            if (
                player.x < ob.x - cameraX + ob.width &&
                player.x + player.width > ob.x - cameraX &&
                player.y < ob.y + ob.height &&
                player.y + player.height > ob.y
            ) {
                endGame("Vier tertusuk duri 😢");
            }
        });

        if (cameraX + player.x >= finishX) {
            endGame("Vier berhasil mengejar kekasihnya ❤️");
        }
    }

    function draw() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
        ctx.drawImage(rumput, 0, canvas.height - 150, canvas.width, 150);

        ctx.drawImage(
            finish,
            finishX - cameraX,
            canvas.height - 250,
            200,
            200
        );

        ctx.drawImage(
            player.image,
            player.x,
            player.y,
            player.width,
            player.height
        );

        obstacles.forEach(ob => {
            ctx.save();
            ctx.translate(ob.x - cameraX + ob.width / 2, ob.y + ob.height / 2);
            ctx.scale(ob.scale, ob.scale);
            ctx.drawImage(duri, -ob.width / 2, -ob.height / 2, ob.width, ob.height);
            ctx.restore();
        });
    }

    function loop() {
        if (!gameRunning) return;
        update();
        draw();
        requestAnimationFrame(loop);
    }

    function endGame(text) {
        gameRunning = false;
        setTimeout(() => {
            alert(text);
            location.reload();
        }, 200);
    }

    loop();
};