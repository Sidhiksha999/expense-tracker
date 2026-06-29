var descriptioninput = document.getElementsByClassName("des")[0];
var amountinput = document.getElementsByClassName("amt")[0];
var cate = document.getElementsByClassName("op")[0];
var addbtn = document.getElementsByClassName("btn1")[0];

var currentbalance = 3452.79;
var currentincome = 50000;
var currentexpense = 750;

function addTransaction() {
    var amountvalue = amountinput.value;

    if (amountvalue === "" || isNaN(amountvalue)) {
        alert("Enter a valid field");
        return; 
    }

    
if(amountvalue>500 ){
    alert("GREEBI INCOMING");
    return;
}
    var amount = parseFloat(amountvalue);
    var description = descriptioninput.value;
    var category = cate.value;

    if (category === "salary") {
        currentincome = currentincome + amount;
        currentbalance = currentbalance + amount;
    } else {
        currentexpense = currentexpense + amount;
        currentbalance = currentbalance - amount;
    }

    document.getElementsByClassName("main-balance")[0].getElementsByTagName("h1")[0].innerText = "$" + currentbalance;
    document.getElementsByClassName("incom")[0].getElementsByTagName("h2")[1].innerText = "$" + currentincome;
    document.getElementsByClassName("exo")[0].getElementsByTagName("h2")[1].innerText = "$" + currentexpense;

    alert("Success! Added " + description + " for $" + amount);

    descriptioninput.value = "";
    amountinput.value = "";
}

addbtn.onclick = addTransaction;