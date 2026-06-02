const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

const width = canvas.width;
const height = canvas.height;
const centerX = width / 2;
const centerY = height / 2;

// --- rotación en 3d ---
let anguloX = 0;
let anguloY = 0;
let anguloZ = 0;

// aqui calcula la rotación en 3d
function transformar3D(x, y, z) {
    let radX = anguloX * Math.PI / 180;
    let radY = anguloY * Math.PI / 180;
    let radZ = anguloZ * Math.PI / 180;

    // rotacion en X
    let x1 = x;
    let y1 = y * Math.cos(radX) - z * Math.sin(radX);
    let z1 = y * Math.sin(radX) + z * Math.cos(radX);

    // rotación en Y
    let x2 = x1 * Math.cos(radY) + z1 * Math.sin(radY);
    let y2 = y1;
    let z2 = -x1 * Math.sin(radY) + z1 * Math.cos(radY);

    // rotación en Z
    let x3 = x2 * Math.cos(radZ) - y2 * Math.sin(radZ);
    let y3 = x2 * Math.sin(radZ) + y2 * Math.cos(radZ);

    return { x: x3, y: y3 };
}

// --- dibujo de estrella en 3d ---
function drawEstrella() {
    ctx.clearRect(0, 0, width, height); 

    // Dibuja ejes
    ctx.beginPath();
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;

    let ejeX_inicio = transformar3D(-centerX, 0, 0);
    let ejeX_fin    = transformar3D(width - centerX, 0, 0);
    let ejeY_inicio = transformar3D(0, centerY, 0);
    let ejeY_fin    = transformar3D(0, centerY - height, 0);

    ctx.moveTo(centerX + ejeX_inicio.x, centerY - ejeX_inicio.y);
    ctx.lineTo(centerX + ejeX_fin.x, centerY - ejeX_fin.y);
    ctx.moveTo(centerX + ejeY_inicio.x, centerY - ejeY_inicio.y);
    ctx.lineTo(centerX + ejeY_fin.x, centerY - ejeY_fin.y);
    ctx.stroke();

    // Etiquetas de ejes
    ctx.fillStyle = 'black';
    ctx.font = 'bold 12px Arial';
    ctx.fillText('X', centerX + ejeX_fin.x - 15, centerY - ejeX_fin.y - 10);
    ctx.fillText('Y', centerX + ejeY_inicio.x + 10, centerY - ejeY_inicio.y + 20);
    ctx.fillText('-X', centerX + ejeX_inicio.x + 10, centerY - ejeX_inicio.y - 10);
    ctx.fillText('-Y', centerX + ejeY_fin.x + 10, centerY - ejeY_fin.y - 10);

    // Estrella
    const tamaño = Math.min(centerX, centerY) * 0.8; 
    const lineas = 25; 
    const paso = tamaño / lineas;

    ctx.beginPath();

    for (let i = 0; i <= lineas; i++) {
        let distanciaX = i * paso;
        let distanciaY = tamaño - distanciaX;

        let q1_A = transformar3D(distanciaX, 0, 0);
        let q1_B = transformar3D(0, distanciaY, 0);
        ctx.moveTo(centerX + q1_A.x, centerY - q1_A.y);
        ctx.lineTo(centerX + q1_B.x, centerY - q1_B.y);

        let q2_A = transformar3D(-distanciaX, 0, 0);
        let q2_B = transformar3D(0, distanciaY, 0);
        ctx.moveTo(centerX + q2_A.x, centerY - q2_A.y);
        ctx.lineTo(centerX + q2_B.x, centerY - q2_B.y);

        let q3_A = transformar3D(-distanciaX, 0, 0);
        let q3_B = transformar3D(0, -distanciaY, 0);
        ctx.moveTo(centerX + q3_A.x, centerY - q3_A.y);
        ctx.lineTo(centerX + q3_B.x, centerY - q3_B.y);

        let q4_A = transformar3D(distanciaX, 0, 0);
        let q4_B = transformar3D(0, -distanciaY, 0);
        ctx.moveTo(centerX + q4_A.x, centerY - q4_A.y);
        ctx.lineTo(centerX + q4_B.x, centerY - q4_B.y);
    }

    ctx.stroke(); 
}

// --- control de rotación ---
function rotar(eje, incremento) {
    if (eje === 'X') anguloX += incremento;
    if (eje === 'Y') anguloY += incremento;
    if (eje === 'Z') anguloZ += incremento;

    drawEstrella(); 
}
