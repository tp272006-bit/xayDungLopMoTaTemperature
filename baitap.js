class Temperature {
    constructor(celsius) {
        this.celsius = celsius;
    }
    toFahrenheit() {
        return this.celsius * 9 / 5 + 32
    }
    toKelvin() {
        return this.celsius + 273.15;
    }
}
let input = prompt("Nhap Nhiet Do (C):")
let celsius = Number(input);

if (isNaN(celsius)) {
    alert("Vui lòng nhập một con số!")
} else if (celsius < -273) {
    alert("Không thể nhỏ hơn -273 C (Nhiệt độ tuyệt đối)!")
} else {
    let t = new Temperature(celsius);
    let f = t.toFahrenheit();
    let k = t.toKelvin();

    alert(
        "Nhiệt độ bạn nhập: " + celsius + " °C\n" +
        "Tương đương:\n" +
        "→ Fahrenheit: " + f.toFixed(2) + " °F\n" +
        "→ Kelvin: " + k.toFixed(2) + " K"
    )
}

