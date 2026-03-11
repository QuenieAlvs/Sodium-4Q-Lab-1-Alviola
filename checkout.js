const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function validateForm() {
    let buyer = PARAMS.get("buyer");
    document.getElementById("greetings").innerText = `Hello, ${buyer}!`;

    let tomatoKetchup = Number(PARAMS.get("tomatoKetchup"));
    document.getElementById("tomatoKetchup").innerText = `Your total price of Tomato Ketchup is, ${75*tomatoKetchup}!`;

    let bananaKetchup = Number(PARAMS.get("bananaKetchup"));
    document.getElementById("bananaKetchup").innerText = `Your total price of Banana Ketchup is, ${80*bananaKetchup}!`;

    let result = ((75)*(tomatoKetchup)) + ((80)*(bananaKetchup));
    document.getElementById("result").innerText = `Your total amount is, ${result}!`;

    let payMoney = Number(PARAMS.get("payMoney"));
    if (payMoney < result) {
        document.getElementById("change").innerText = "You do not have enough money.";
    } else {
        let change;
        document.getElementById("change").innerText = `Your change is, ${payMoney-result}!`;
    }
}