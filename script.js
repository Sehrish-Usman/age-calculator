function runApp() {

    // GET VALUES
    let name = document.getElementById("name").value;
    let birthYear = Number(document.getElementById("birthYear").value);
    let movie = document.getElementById("movie").value;

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let currentYear = new Date().getFullYear();
    let age = currentYear - birthYear;

    // ADDITION
    let sum = num1 + num2;

    // POSITIVE / NEGATIVE
    let type = "";
    if (sum > 0) {
        type = "Positive";
    } else if (sum < 0) {
        type = "Negative";
    } else {
        type = "Zero";
    }

    // LOOP 1–10
    let loopNumbers = "";
    for (let i = 1; i <= 10; i++) {
        loopNumbers += i + " ";
    }

    // OUTPUT ON SCREEN
    document.getElementById("output").innerHTML = `
        <p><b>Name:</b> ${name}</p>
        <p><b>Age:</b> ${age}</p>
        <p><b>Favorite Movie:</b> ${movie}</p>

        <p><b>Addition Result:</b> ${sum}</p>
        <p><b>Number Type:</b> ${type}</p>

        <p><b>Numbers (1–10):</b> ${loopNumbers}</p>
    `;

    // CONSOLE (EXTRA)
    console.log(`My name is ${name}, I am ${age}, I love ${movie}`);
}