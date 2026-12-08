let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

const form = document.getElementById("transactionForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let description = document.getElementById("description").value.trim();
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;

    if (!description || !category || !date || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter valid transaction details.");
        return;
    }

    let transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type,
        category: category,
        date: date
    };

    transactions.push(transaction);

    saveData();

    form.reset();

    displayTransactions();

});

function saveData() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}

function displayTransactions() {

    let income = 0;
    let expense = 0;

    let list = document.getElementById("transactionList");

    list.innerHTML = "";

    if (transactions.length === 0) {
        list.innerHTML = "<p>No transactions yet.</p>";
    }

    transactions.forEach(function(item) {

        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }

        let div = document.createElement("div");

        div.className = "transaction";

        let info = document.createElement("div");
        info.className = "transaction-info";

        let title = document.createElement("h3");
        title.textContent = item.description;

        let details = document.createElement("small");
        details.textContent = item.category + " | " + item.date;

        info.appendChild(title);
        info.appendChild(details);

        let amount = document.createElement("span");

        amount.className = item.type === "income"
            ? "income-text"
            : "expense-text";

        amount.textContent =
            (item.type === "income" ? "+" : "-") +
            "₹" + item.amount.toFixed(2);

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(item.id);
        });

        div.appendChild(info);
        div.appendChild(amount);
        div.appendChild(deleteButton);

        list.appendChild(div);

    });

    document.getElementById("income").textContent =
        "₹" + income.toFixed(2);

    document.getElementById("expense").textContent =
        "₹" + expense.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + (income - expense).toFixed(2);

}

function deleteTransaction(id) {

    transactions = transactions.filter(function(item) {
        return item.id !== id;
    });

    saveData();

    displayTransactions();

}

// Display saved transactions
displayTransactions();