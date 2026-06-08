const transaction = [];

function BT() {
    let text = document.getElementById("name").value;
    let amount = parseFloat(document.getElementById("amount").value);

    let type;

    if (amount > 0) {
        type = "income";
    } else {
        type = "expense";
    }

    transaction.push({
        text: text,
        amount: amount,
        type: type
    });

    let total = 0;
    let income = 0;
    let expense = 0;

    transaction.forEach((x) => {
        total += x.amount;

        if (x.type === "income") {
            income += parseInt(x.amount);
        } else {
            expense += parseInt(x.amount);
        }
    });

    document.getElementById("balance").innerHTML = "$" + total.toFixed(2);
    document.getElementById("income").innerHTML = "$" + income.toFixed(2);
    document.getElementById("expenses").innerHTML = "$" + expense.toFixed(2);

    let list = document.getElementById("list");
    let li = document.createElement("li");
let node = document.createTextNode(text + " - $" + amount.toFixed(2));
   li.appendChild(node);
   list.appendChild(li);

}