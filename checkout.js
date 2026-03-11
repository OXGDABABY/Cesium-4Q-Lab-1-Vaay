const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {
    let costumer = PARAMS.get("costumer");
    document.getElementById("greetings").innerText = `Hello, ${costumer}!`;

    let durianFruit = PARAMS.get("durianFruit");
    document.getElementById("durianFruit").innerText = `You ordered ${durianFruit} durian/s`;

    let dragonFruit = PARAMS.get("dragonFruit");
    document.getElementById("dragonFruit").innerText = `You ordered ${dragonFruit} dragon fruit/s`;

    let moneyPay = PARAMS.get("moneyPay");
    document.getElementById("moneyPay").innerText = `Your money is ${moneyPay} pesos`;

    let amountItems = (durianFruit*50) + (dragonFruit*30);
    document.getElementById("amountItems").innerText = `Your total is ${amountItems} pesos`;

    let kambyo = (moneyPay-amountItems);

    if (moneyPay>=amountItems){
        output=kambyo;
    } else {
        alert ("insufficient funds")
        return true;
    }

    document.getElementById("kambyo").innerText = `Your change is ${kambyo} pesos`;
    return false;

}
