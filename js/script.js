// calcula e confere os dados
const form = document.getElementById("form-treino")
const erro = document.getElementById("erro")
const resultado = document.getElementById("resultado")

form.addEventListener("submit", function (evento) {
    evento.preventDefault()
    erro.hidden = true
    resultado.hidden = true

    try {
        const distancia = Number(document.getElementById("distancia").value)
        const tempo = Number(document.getElementById("tempo").value)
        const peso = Number(document.getElementById("peso").value)

        if (!Number.isFinite(distancia) || !Number.isFinite(tempo) || !Number.isFinite(peso)) {
            throw new Error("Digite apenas números.")
        }

        if (!distancia || !tempo || !peso) {
            throw new Error("Preencha todos os campos.")
        }

        if (distancia < 1 || distancia > 42) {
            throw new Error("A distância deve ficar entre 1 e 42 km.")
        }

        if (tempo < 5 || tempo > 600) {
            throw new Error("O tempo deve ficar entre 5 e 600 minutos.")
        }

        if (peso < 30 || peso > 200) {
            throw new Error("O peso deve ficar entre 30 e 200 kg.")
        }

        const ritmo = tempo / distancia
        const velocidade = distancia / (tempo / 60)
        const calorias = distancia * peso * 1.036

        // mostra o resultado
        document.getElementById("ritmo").textContent = ritmo.toFixed(1).replace(".", ",") + " min/km"
        document.getElementById("velocidade").textContent = velocidade.toFixed(1).replace(".", ",") + " km/h"
        document.getElementById("calorias").textContent = Math.round(calorias) + " kcal"

        resultado.hidden = false
    } catch (falha) {
        erro.textContent = falha.message
        erro.hidden = false
    }
})
