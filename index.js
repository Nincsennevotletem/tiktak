const mezok = document.querySelectorAll("#tarjatek .mezo")

let jelenjatekos = "X"

console.log(mezok)

for (let i = 0; i < mezok.length; i++) {
    mezok[i].addEventListener("click", function(){
        mezok[i].textContent = jelenjatekos
        if (jelenjatekos == "X"){
            jelenjatekos = "O"
        } else{
            jelenjatekos = "X"
        }
    })
}
