

let num1=Number(prompt("Enter a number,please."));
document.getElementById("box1").textContent=num1;
let operator=prompt("Enter an arithematic operator,please. +,-,*,/");
document.getElementById("box2").textContent=operator;
let num2=Number(prompt("Enter a number again"));
document.getElementById("box3").textContent=num2;
let result;

if(operator==='+')
{

    result=num1+num2;

}
else if(operator==='*')
{
    result=num1*num2;
}
else if(operator==='-')
{
    result=num1-num2; 
}
else if(operator==='/')
{
    result=num1/num2;
}
else
{
    result="invalid!";
}
document.getElementById("box4").textContent=result;
if (operator==='*')
{
    document.getElementById("box2").textContent="×"
}
if (operator==='/')
    {
        document.getElementById("box2").textContent="÷"
    }




