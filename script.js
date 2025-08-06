window.onload = function () {
    let message = "Good Day ";
    let firstName = prompt("please enter your first name!");
    let lastName = prompt("please enter your last name!");
    let benger = "!"
    let fullName = firstName + " " + lastName;
    document.getElementById("outputStatment").innerHTML = message + fullName + benger;
    document.getElementById("span").innerHTML = message + fullName + benger;

};


//clear the statment
document.getElementById("clearStatment").onclick = function () {
    document.getElementById("statment").innerHTML = ' ';
};

//clear the output
document.getElementById("clearOutput").onclick = function () {
    document.getElementById("outputStatment").innerHTML = ' ';
};
document.getElementById("Concatination").onclick = function () {
    let str1 = "hello";
    let str2 = "world";
    document.getElementById("statment").innerHTML = str1 + "<br>" + str2;
    document.getElementById("outputStatment").innerHTML = str1 + " " + str2;
};

document.getElementById("AskNameFromUser").onclick = function () {
    let startname = prompt("please enter your first name!");
    let endName = prompt("please enter your last name!");
    let benger = "!"
    let fullName = startname + " " + endName;
    document.getElementById("outputStatment").innerHTML = fullName + benger;

};

document.getElementById("ComparisionOperator").onclick = function () {
    let num1 = +prompt("please enter 1st number");

    let num2 = +prompt("please enter 2nd number");
    document.getElementById("statment").innerHTML = num1 + "=" + num2;
    if (num1 == num2) {
        document.getElementById("outputStatment").innerHTML = "numbers are equal";
    }
    else {
        document.getElementById("outputStatment").innerHTML = "numbers are not equal";
    }
};

document.getElementById("ifElseIf").onclick = function () {
    let one = +prompt("please enter 1st number");
    let two = +prompt("please enter 2nd number");
    if (one == two) {
        document.getElementById("outputStatment").innerHTML = "numbers are equal";
    }
    else {
        document.getElementById("outputStatment").innerHTML = "numbers are not equal";
    }
};


document.getElementById("testingSetsOfConditions").onclick = function () {
    let age = +prompt("enter your age!")
    let weight = +prompt("enter your weight!")
    if (age >= 18 && weight <= 70) {
        alert("you are a smart guy")
        document.getElementById("outputStatment").innerHTML = "you are a smart guy";
    }
    else {
        alert("you are a fat boy")
        document.getElementById("outputStatment").innerHTML = "you are a fat boy";
    }
};


document.getElementById("ifStatmentNested").onclick = function () {
    let age = +prompt("enter your age!")
    let weight = +prompt("enter your weight!")
    if (age >= 18) {
        if (weight <= 70) {
            alert("You are a smart guy");
            document.getElementById("outputStatment").innerHTML = "You are a Smart guy";
        } else {
            alert("You are a fat guy");
            document.getElementById("outputStatment").innerHTML = "You are a fat guy";
        }
    } else {
        alert("You are a baby");
        document.getElementById("outputStatment").innerHTML = "You are a baby";
    }
};
document.getElementById("Login").onclick = function () {
    let userName = prompt("Enter UserName")
    let passw = prompt("Enter Password")
    document.getElementById("statment").innerHTML = " Please Enter This Info To  Login: <br> Username=M.Sahil <br> Password=1122";

    if (userName === "M.sahil" && passw === "1122") {
        alert("User Login")
        document.getElementById("outputStatment").innerHTML = "user login";
        document.write("Now You Are Use Pakitaan High Speed Internet😇")

    }
    else {
        alert("User don't Login")
        document.getElementById("outputStatment").innerHTML = "user don't Login";
    }
};

document.getElementById("Check").onclick = function () {

    alert("please check all the buttons ")
    document.getElementById("outputStatment").innerHTML = "please check all the buttons";
}