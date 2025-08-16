document.addEventListener("DOMContentLoaded", () => {
    const display = document.getElementById("display");
    const buttons = document.querySelectorAll("button");

    let expression = "";

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const value = button.textContent;

            if (value === "C") {
                expression = "";
                display.value = "";
            } else if (value === "=") {
                try {
                    const result = math.evaluate(expression);

                    if (typeof result === "number") {
                        display.value = result.toLocaleString("en-IN");
                        expression = result.toString();
                    } else {
                        display.value = result;
                        expression = result.toString();
                    }
                } catch (err) {
                    display.value = "Error";
                    expression = "";
                }
            } else {
                expression += value;
                const formatted = expression.replace(/(\d+)(?=[^\d]*$)/, (match) =>
                    Number(match).toLocaleString("en-IN")
                );

                display.value = formatted;
            }
        });
    });
});