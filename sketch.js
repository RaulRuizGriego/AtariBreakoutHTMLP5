let bricks = [];
let screenWidth = 1000;
let screenHeight = 800;
let score = 0;
let lives = 3;
let barrax = 400;
let ball;
let juegoIniciado = false;
let gano = false; // Nueva variable de estado

function setup() {
    createCanvas(1000, 800);
    ball = new Ball(500, 400, random(-3, 3), 3, "red", 25);
    // hacer los bloques
    for (let c = 0; c < 8; c++) {
        for (let f = 0; f < 4; f++) {
            bricks.push(new Brick(85 + (c * 105), 50 + (f * 40), 100, 30, 'blue', 1));
        }
    }
}

function draw() {
    background(220);

    // Mover barra con flechas
    if (keyIsDown(LEFT_ARROW) && barrax > 0) { barrax -= 11; }
    if (keyIsDown(RIGHT_ARROW) && barrax < width - 150) { barrax += 11; }

    fill(255); // pintar barra
    rect(barrax, 700, 150, 20);

    // Dibujar bloques y gestionar colisiones
    for (let i = 0; i < bricks.length; i++) {
        let brick = bricks[i];
        brick.dibujar();

        if (ball.startX + ball.size / 2 > brick.x && ball.startX - ball.size / 2 < brick.x + brick.width &&
            ball.startY + ball.size / 2 > brick.y && ball.startY - ball.size / 2 < brick.y + brick.height) {
            
            ball.SpeedY *= -1;
            brick.resistance -= 1;

            if (brick.resistance <= 0) {
                bricks.splice(i, 1);
                score += 50; 
                i--; 
            }
            break; 
        }
    }

    // Verificar victoria
    if (bricks.length === 0 && lives > 0) {
        gano = true;
        juegoIniciado = false;
    }

    // Texto de vidas y puntuación
    fill(0); 
    textSize(24);
    textAlign(LEFT, TOP); 
    text("Vidas: " + lives, 20, 20);
    text("Puntuación: " + score, 20, 50);

    if (juegoIniciado) {
        ball.dibujar();
        ball.startX += ball.SpeedX;
        ball.startY += ball.SpeedY;

        // paredes
        if (ball.startX + ball.size / 2 > width || ball.startX - ball.size / 2 < 0) { ball.SpeedX *= -1; }
        if (ball.startY - ball.size / 2 < 0) { ball.SpeedY *= -1; }
        
        // perder vida
        if (ball.startY >= 775) {
            lives -= 1; 
            ball.startX = 500; ball.startY = 400; 
            ball.SpeedX = random(-3, 3); ball.SpeedY = 3;
            juegoIniciado = false; 
        }
        
        // chocar con barra
        if (ball.startY + ball.size / 2 >= 700 && ball.startY + ball.size / 2 <= 720 && ball.startX >= barrax && ball.startX <= barrax + 150) {
            ball.startY = 700 - ball.size / 2;
            if (ball.SpeedY > 0) { ball.SpeedY *= -1; }
            let centroBarra = barrax + 75;
            let distanciaDelCentro = ball.startX - centroBarra;
            ball.SpeedX = distanciaDelCentro * 0.15;
            score += 10;
            ball.SpeedY *= 1.2;
        }
    } else {
        fill(0);
        textSize(32);
        textAlign(CENTER, CENTER);
        
        // Mensajes de estado
        if (gano) {
            text("¡FELICIDADES! GANASTE \n Puntuación final: " + score, width / 2, height / 2);
        } else if (lives <= 0) {
            text("GAME OVER \n RECARGA LA PÁGINA", width / 2, height / 2);
        } else if (lives < 3 && lives > 0) {
            text("PERDISTE UNA VIDA \n ESPACIO PARA CONTINUAR", width / 2, height / 2);
        } else {
            text("Presiona la barra espaciadora para iniciar el juego", width / 2, height / 2);
        }
    }
}
    
class Ball {
    constructor(startX, startY, SpeedX, SpeedY, fillColor, size) {
        this.startX = startX; this.startY = startY;
        this.SpeedX = SpeedX; this.SpeedY = SpeedY;
        this.fillColor = fillColor; this.size = size;
    }
    dibujar() {
        fill(this.fillColor);
        ellipse(this.startX, this.startY, this.size, this.size);
    }
}

class Brick {
    constructor(x, y, width, height, color, resistance) {
        this.x = x; this.y = y; this.width = width;
        this.height = height; this.color = color; this.resistance = resistance;
    }
    dibujar() {
        fill(this.color);
        rect(this.x, this.y, this.width, this.height);
    }
}

function keyPressed() {
    if (key === ' ' && lives > 0 && !gano) { juegoIniciado = true; }
}