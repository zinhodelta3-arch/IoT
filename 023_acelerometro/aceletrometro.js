const servo = 18;

I2C1.setup();
let angAnterior = 0
let mpu = require("MPU6050").connect(I2C1);
let angulo = new Array(20).fill(0);

setInterval(() =>
{

    let acc = mpu.getGravity();
    let gyro = mpu.getDegreesPerSecond();
    let temp = mpu.getTemperature();

    let accZ = acc[2].toFixed(2);
    let accZServo = 90 + 90 * accZ;
    
    if(accZServo < 0)         accZServo = 0;
    else if (accZServo > 180) accZServo = 180;

    angulo.unshift(accZServo);
    angulo.pop();

    let anguloMedia = 0;
    for (let i = 0; i < angulo.length; ++i)
        anguloMedia = anguloMedia + angulo[i];
    anguloMedia = anguloMedia/angulo.length | 0;

    if(angAnterior != anguloMedia)
    {
        let pos = (accZServo/18 + 2.5) / 100;
        analogWrite(servo, pos, {freq: 50});
        angAnterior = anguloMedia;
    }

    // console.log("Ax:" + acc[0].toFixed(2));
    // console.log("Ay:" + acc[1].toFixed(2));
    // console.log("Az:" + acc[2].toFixed(2));
    // console.log("Gx:" + gyro[0].toFixed(0));
    // console.log("Gy:" + gyro[1].toFixed(0));
    // console.log("Gz:" + gyro[2].toFixed(0));
    // console.log("T:" + temp.toFixed(0));
    // Serial1.print(">");
    // Serial1.print("Ax:" + acc[0].toFixed(2) + ",");
    // Serial1.print("Ay:" + acc[1].toFixed(2) + ",");
    // Serial1.print("Az:" + acc[2].toFixed(2) + "\r\n");

    console.log(anguloMedia);
}, 100)

