const resultEle = document.getElementById("result-body");
const submitBtn = document.getElementById("submit-btn");
const sumEle = document.getElementById("sum")

// برای نشان دادن مجموع قیمت ها 1228
let sum = 0;

submitBtn.onclick = function(){
    const customerNameEle = document.getElementById("customerName");
    const productName = document.getElementById("productName");
    const productPrice = document.getElementById("productPrice");
    const productQTY = document.getElementById("productQTY");   

if (customerNameEle.value ==""){
    alert("لطفانام خودراواردنمایید");
    return;
}
if (productName.value ==""){
    alert("لطفانام محصول راواردنمایید");
    return;
}
if (productPrice.value ==""){
    alert("لطفاقیمت محصول راواردنمایید");
    return;
}
if(productQTY.value ==""){
    alert("لطفاتعدادمحصول راواردنمایید");
    return;
}
    // 1228
    let currentSum = (productPrice.value*productQTY.value);
    sum +=currentSum;

    let newRecord ="<tr>" ;
    newRecord+="<td>" + productName.value + "</td>";  
    newRecord+="<td>" + productPrice.value + "</td>";
    newRecord+="<td>" + productQTY.value + "</td>";
    // 1228
    newRecord+="<td>" + currentSum + "</td>"; 
    newRecord+="</tr>" ;
    resultEle.innerHTML += newRecord; 

    // برای زمانی که نام خود را واردکردیم دیگر ان را نتوان تغییر داد
    customerNameEle.readOnly = "readonly";
    customerNameEle.disabled = "disabled";

    // برای زمانی که سفارش خود را تایید کردیم فرم دوباره خالی شود
    productName.value = "";
    productPrice.value = "";
    productQTY.value = "";

    // 1228
    sumEle.innerText ="مجموع قابل پرداخت" + sum;
};

const printBtn  = document.getElementById("print-btn");
printBtn.onclick = function(){
    window.print();
}
