const input = document.getElementById("inputHabilidades");
const lista = document.getElementById("listaHabilidades");
const parrafoContador = document.getElementById("textContador");
const btnSuma = document.getElementById("btnSuma");
const btnResta = document.getElementById("btnResta");

let valorParrafo = parrafoContador.textContent;

input.addEventListener("keydown", (e) =>{
    if(e.key === "Enter"){
        const texto = input.value.trim();
        const nuevaHabilidad = document.createElement('li');
        nuevaHabilidad.innerText = texto;
        lista.appendChild(nuevaHabilidad);
    }
}
)

btnSuma.addEventListener('click', ()=>{
    valorParrafo++;
    parrafoContador.innerText = valorParrafo;
})
btnResta.addEventListener('click', ()=>{
    valorParrafo--;
    parrafoContador.innerText = valorParrafo;
})




document.getElementById('btn-alert').addEventListener("click",() =>{
    alert('ALERTA!')
})