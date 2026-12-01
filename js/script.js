// calcula o treino
const form = document.getElementById("form-treino")
const resultado = document.getElementById("resultado")

form.addEventListener("submit", function (evento) {
    evento.preventDefault()

    const distancia = Number(document.getElementById("distancia").value)
    const tempo = Number(document.getElementById("tempo").value)
    const peso = Number(document.getElementById("peso").value)

    const ritmo = tempo / distancia
    const velocidade = distancia / (tempo / 60)
    const calorias = distancia * peso * 1.036

    document.getElementById("ritmo").textContent = ritmo.toFixed(1).replace(".", ",") + " min/km"
    document.getElementById("velocidade").textContent = velocidade.toFixed(1).replace(".", ",") + " km/h"
    document.getElementById("calorias").textContent = Math.round(calorias) + " kcal"

    resultado.hidden = false
})
