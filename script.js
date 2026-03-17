function calculate() {
    let base = document.getElementById("base").value;
    let required = document.getElementById("required").value;
    let quantity = document.getElementById("quantity").value;
    let price = document.getElementById("price").value;

    if (base == "" || required == "" || quantity == "") {
        alert("Please fill all fields!");
        return;
    }

    let newQuantity = (required / base) * quantity;
    let cost = newQuantity * price;

    document.getElementById("result").innerHTML =
        "Optimized Quantity: " + newQuantity.toFixed(2) + " grams <br> Cost: ₹" + cost.toFixed(2);

    // Smart suggestions
    let suggestion = "";

    if (required > 50) {
        suggestion = "⚠ Cook in batches to maintain quality.";
    } else if (required < 5) {
        suggestion = "💡 Small batch → focus on taste precision.";
    } else {
        suggestion = "✅ Optimal cooking range!";
    }

    document.getElementById("suggestion").innerHTML = suggestion;
}

// Rating system
function rate(stars) {
    let message = "";

    if (stars <= 2) {
        message = "❌ Improve taste: Reduce salt/spices balance.";
    } else if (stars == 3) {
        message = "⚠ Average taste: Slight improvements needed.";
    } else {
        message = "✅ Great taste consistency!";
    }

    alert("Rating: " + stars + "⭐\n" + message);
}
