//contador
let contador = 0;

let mais = document.getElementById("mais");
let menos = document.getElementById("menos");
let contadorspan = document.getElementById("contador");
let containerpiada = document.getElementById("contador");

mais.addEventListener("click", () => {
    contador++;
    contadorspan.textContent = contador;
    if (contador > 9) {
        let piada = document.createElement("p");
            piada.textContent = "armaria, para mais nao é mermao";
            containerpiada.appendChild(piada);
    }
});

menos.addEventListener("click", () => {
    if (contador === 0) {
        alert("O contador já está em zero, meu chapa");
        return;
    }
    contador--;
    contadorspan.textContent = contador;
});

// caracteres
let input = document.getElementById("inputtexto");
let containertexto = document.getElementById("containertexto");
let caracteres = document.getElementById("caracteres");

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        let texto = input.value.trim();

        if (texto !== "") {
            let p = document.createElement("p");
            p.textContent = texto;
            containertexto.appendChild(p);
        }

        input.value = "";
        caracteres.textContent = 0;
    }
});

input.addEventListener("input", () => {
    const texto = input.value.replace(/\s/g, "");
    caracteres.textContent = texto.length;
});

// ===Lista===
let tipolista = document.getElementById("tipolista");
let btnlista = document.getElementById("addLista");
let containerListas = document.getElementById("containerListas");

btnlista.addEventListener("click", () => {
    let tipo = tipolista.value;

    let lista = document.createElement(tipo);

    for (let i = 1; i <= 3; i++) {
        let li = document.createElement("li");
        li.textContent = `Item ${i}`;
        lista.appendChild(li);
    }

    containerListas.appendChild(lista);
});

// resetar tudo
let btnresetar = document.getElementById("resetar");

btnresetar.addEventListener("click", () => {
    contador = 0;
    contadorspan.textContent = 0;

    containerpiada.innerHTML = "";
    containertexto.innerHTML = "";
    containerListas.innerHTML = "";

    input.value = "";
    charCount.textContent = 0;
});