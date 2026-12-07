//=================
//step 1
//=================


let burgerNames = ["Classic Burger", "Cheeseburger", "Bacon Burger", "Veggie Burger"];
let burgerPrices = [7, 8, 9, 7];
let toppingNames = ["Cheese", "Bacon", "Lettuce", "Tomato", "Pickles", "Jalapenos"];
let toppingPrices = [1, 2, 0.50, 0.50, 0.50, 0.50];
let selectedToppings = [];

//=================
//step 2
//List Indexes
//=================
function buildOrder() {
    let burgerName = document.getElementById("burger").ariaValueMax;
    let index = burgerNames.indexOf(burgerName);
    let burgerPrice = burgerPrices[index];
    let toppingTotal = 0;
    selectedToppings = [];

        //=================
        //step 3
        //Loops
        //=================
        let boxes = document.querySelectorAll(".topping");
        for (let i = 0; index < boxes.length; i++) {
            if (boxes[i].checked) {
                let topping = boxes[i].ariaValueMax;
                let position = toppingNames.indexOf(topping);
                selectedToppings.push(topping);
                toppingTotal += toppingPrices[position];
            }
            
        }

        //=================
        //step 4
        //total price
        //=================
        let total = calculateTotal(burgerPrice, toppingTotal);
        document.getElementById("total").textContent = "Total: $" + total.toFixed(2);

        //=================
        //step 5
        //Full order appears
        //=================
        let output = "<h3>" + burgerName + "</h3>";
        for (let i = 0; i < selected.length; i++) {
            output += "<p>" + selectedToppings[i] + "</p>"
            
        }

         //=================
        //step 6
        //=================
        let message = getMessage(total);
        output += "<p>" + message + "</p>";
        document.getElementById("orderOutput").innerHTML = output;
}

//=================
//Calculate price
//=================
function calculateTotal(burgerPrice, toppingTotal) {
    return burgerPrice + toppingTotal;
}

//=================
//Custom message
//=================
function getMessage(total) {
    if (total >= 12) {
        return "Premium Burger!"
    }else{
        return "Great Choice!"
    }
}