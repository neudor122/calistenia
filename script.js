const params = new URLSearchParams(window.location.search);

const id = params.get("id");

const movimento = movimentos[id];

if (movimento) {

    document.getElementById("nomeMovimento").innerText =
        movimento.nome;

    document.getElementById("videoPrincipal").src =
        movimento.video;

    document.getElementById("descricao").innerText =
        movimento.descricao;

    const listaMusculos =
        document.getElementById("musculos");

    movimento.musculos.forEach(musculo => {

        listaMusculos.innerHTML +=
            `<li>${musculo}</li>`;

    });

    const progressoes =
        document.getElementById("progressoes");

    movimento.progressoes.forEach(exercicio => {

        progressoes.innerHTML += `

        <div class="exercicio">

            <h3>${exercicio.nome}</h3>

            <iframe
            width="100%"
            height="315"
            src="${exercicio.video}"
            frameborder="0"
            allowfullscreen>
            </iframe>

        </div>

        `;

    });

}

const nomeMovimento = document.getElementById("nomeMovimento");

if (nomeMovimento) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const movimento = movimentos[id];

    if (movimento) {
        nomeMovimento.innerText = movimento.nome;
    }
}