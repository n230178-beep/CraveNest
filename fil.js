
function calculateTotal() {
    let total = 0;

    let rows = document.querySelectorAll("table tr");

    rows.forEach(function(row) {
        let checkbox = row.querySelector(".select");
        let quantity = row.querySelector(".qty");
        let price = row.querySelector(".price");

        if (checkbox && quantity && price && checkbox.checked) {
            let qty = Number(quantity.value);
            let itemPrice = Number(price.innerText);

            total += qty * itemPrice;
        }
    });

    document.getElementById("totalAmount").innerText = total;
}

// Update total whenever a checkbox or quantity changes
document.querySelectorAll(".select, .qty").forEach(function(input) {
    input.addEventListener("change", calculateTotal);
});

function addToCard() {
    let cartCount = Number(document.getElementById("cartCount").innerText);
    let selectedItems = 0;

    document.querySelectorAll("table tr").forEach(function(row) {
        let checkbox = row.querySelector(".select");
        let quantity = row.querySelector(".qty");

        if (checkbox && quantity && checkbox.checked) {
            selectedItems += Number(quantity.value);
        }
    });

    if (selectedItems === 0) {
        alert("Please select at least one item!");
        return;
    }

    cartCount += selectedItems;

    document.getElementById("cartCount").innerText = cartCount;

    alert("Items added to cart successfully!");
}
