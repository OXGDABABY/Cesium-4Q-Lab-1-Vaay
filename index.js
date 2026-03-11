function validateForm(){
    let costumer = document.forms["checkout-form"]["costumer"].value;
    document.forms["checkout-form"]["costumer"].value = costumer.trim();
    if (costumer.trim() === "") {
        alert("Name is required");
        return false;
    }

    return true;
}