I2C1.setup();
let lcd = require("HD44780").connectI2C(I2C1);
lcd.setCursor(0, 0);
lcd.print("Teste          ");