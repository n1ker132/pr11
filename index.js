// Кнопки правил

const rulesBtn = document.getElementById("rules-btn");
const closeBtn = document.getElementById("close-btn");
const rules = document.getElementById("rules");

rulesBtn.addEventListener("click", () => {
    rules.classList.add("show");
});

closeBtn.addEventListener("click", () => {
    rules.classList.remove("show");
});

// Canvas

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Рахунок

let score = 0;

// М'яч

const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    size: 10,
    speed: 4,
    dx: 4,
    dy: -4
};

// Платформа

const paddle = {
    x: canvas.width / 2 - 50,
    y: canvas.height - 25,
    w: 100,
    h: 12,
    speed: 8,
    dx: 0
};

// Блоки

const brickInfo = {
    w: 70,
    h: 20,
    padding: 10,
    offsetX: 35,
    offsetY: 60,
    visible: true
};

const brickRowCount = 9;
const brickColumnCount = 5;

const bricks = [];

for(let i=0;i<brickRowCount;i++){

    bricks[i]=[];

    for(let j=0;j<brickColumnCount;j++){

        const x =
            i*(brickInfo.w+brickInfo.padding)
            +brickInfo.offsetX;

        const y =
            j*(brickInfo.h+brickInfo.padding)
            +brickInfo.offsetY;

        bricks[i][j] = {
            x,
            y,
            ...brickInfo
        };
    }
}

// Малювання рахунку

function drawScore(){

    ctx.font = "20px Arial";
    ctx.fillStyle = "#000";

    if(score >= 25){

        ctx.fillText(
            "ІПЗ найкращі!!!",
            canvas.width - 220,
            30
        );

    }else{

        ctx.fillText(
            `Score: ${score}`,
            canvas.width - 120,
            30
        );
    }
}

// М'яч

function drawBall(){

    ctx.beginPath();

    ctx.arc(
        ball.x,
        ball.y,
        ball.size,
        0,
        Math.PI*2
    );

    ctx.fillStyle = "#0d8de0";
    ctx.fill();

    ctx.closePath();
}

// Платформа

function drawPaddle(){

    ctx.beginPath();

    ctx.rect(
        paddle.x,
        paddle.y,
        paddle.w,
        paddle.h
    );

    ctx.fillStyle = "#0d8de0";

    ctx.fill();

    ctx.closePath();
}

// Блоки

function drawBricks(){

    bricks.forEach(column=>{

        column.forEach(brick=>{

            ctx.beginPath();

            // своя форма блоку
            ctx.roundRect(
                brick.x,
                brick.y,
                brick.w,
                brick.h,
                5
            );

            ctx.fillStyle =
                brick.visible
                    ? "#0d8de0"
                    : "transparent";

            ctx.fill();

            ctx.closePath();
        });
    });
}

// Відобразити всі блоки

function showAllBricks(){

    bricks.forEach(column=>{

        column.forEach(brick=>{

            brick.visible = true;
        });
    });
}

// Збільшення рахунку

function increaseScore(){

    score++;

    // кожні 10 очок прискорення

    if(score % 10 === 0){

        ball.speed++;

        ball.dx =
            ball.dx > 0
                ? ball.speed
                : -ball.speed;

        ball.dy =
            ball.dy > 0
                ? ball.speed
                : -ball.speed;
    }
}

// Переміщення платформи

function movePaddle(){

    paddle.x += paddle.dx;

    if(
        paddle.x + paddle.w >
        canvas.width
    ){
        paddle.x =
            canvas.width - paddle.w;
    }

    if(paddle.x < 0){
        paddle.x = 0;
    }
}

// Переміщення м'яча

function moveBall(){

    ball.x += ball.dx;
    ball.y += ball.dy;

    // ліва/права стіна

    if(
        ball.x + ball.size >
        canvas.width ||

        ball.x - ball.size < 0
    ){
        ball.dx *= -1;
    }

    // верх

    if(
        ball.y - ball.size < 0
    ){
        ball.dy *= -1;
    }

    // платформа

    if(
        ball.x > paddle.x &&
        ball.x < paddle.x + paddle.w &&
        ball.y + ball.size >
        paddle.y
    ){
        ball.dy = -ball.speed;
    }

    // блоки

    bricks.forEach(column=>{

        column.forEach(brick=>{

            if(brick.visible){

                if(
                    ball.x > brick.x &&
                    ball.x < brick.x + brick.w &&
                    ball.y > brick.y &&
                    ball.y < brick.y + brick.h
                ){

                    ball.dy *= -1;

                    brick.visible = false;

                    increaseScore();
                }
            }
        });
    });

    // програш

    if(
        ball.y + ball.size >
        canvas.height
    ){

        score = 0;

        showAllBricks();

        ball.x = canvas.width/2;
        ball.y = canvas.height/2;

        ball.dx = 4;
        ball.dy = -4;
        ball.speed = 4;
    }
}

// Малювання

function draw(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    drawScore();
    drawBall();
    drawPaddle();
    drawBricks();
}

// Клавіші

document.addEventListener(
    "keydown",
    keyDown
);

document.addEventListener(
    "keyup",
    keyUp
);

function keyDown(e){

    if(
        e.key==="ArrowRight" ||
        e.key==="Right"
    ){
        paddle.dx = paddle.speed;
    }

    if(
        e.key==="ArrowLeft" ||
        e.key==="Left"
    ){
        paddle.dx = -paddle.speed;
    }
}

function keyUp(e){

    if(
        e.key==="ArrowRight" ||
        e.key==="Right" ||
        e.key==="ArrowLeft" ||
        e.key==="Left"
    ){
        paddle.dx = 0;
    }
}

// Оновлення

function update(){

    movePaddle();
    moveBall();

    draw();

    requestAnimationFrame(update);
}

update();