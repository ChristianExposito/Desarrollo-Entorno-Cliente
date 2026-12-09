let divs = document.getElementsByTagName("div");
let salida = "";
for(let i = 0;i< divs.length; i++){
    let elem = div[i];
    console.log(elem.className);
    if(elem.className === "importante"){
        salida += elem.textContent + " ";
        console.log("ok");
    } 
}
let output = document.getElementById("salida");
output.textContent = salida;