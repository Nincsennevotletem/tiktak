const mezok = document.querySelectorAll("#tarjatek .mezo")
const ujra = document.getElementById("uj")

let jelenjatekos = "O"

console.log(mezok)

for (let i = 0; i < mezok.length; i++) {
    mezok[i].addEventListener("click", function(){
        if (mezok[i].textContent == ""){
            if (jelenjatekos == "X"){
                jelenjatekos = "O"
            }else{
                jelenjatekos = "X"
            }
            mezok[i].textContent = jelenjatekos
        }
    })
}
ujra.addEventListener("click", function(){
    for(let i = 0; i < mezok.length; i++){
        mezok[i].textContent = ""
        jelenjatekos = "O"
    }
})