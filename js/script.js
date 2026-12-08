
const API_URL = "http://localhost:3000/filmes"

const lista = document.getElementById("listarFilmes")
const mensagemVazia = document.getElementById("mensagemVazia")

async function carregarFilmes() {
    if (!lista || !mensagemVazia) return

    try {
        const resposta = await fetch(API_URL)

        if (!resposta.ok) {
            throw new Error("Erro ao buscar filmes")
        }

        const filmes = await resposta.json()

        lista.innerHTML = ""

        if (!Array.isArray(filmes) || filmes.length === 0) {
            mensagemVazia.textContent = "Nenhum filme cadastrado no momento."
            mensagemVazia.hidden = false
            return
        }

        mensagemVazia.hidden = true

        filmes.forEach(filme => {
            criarCard(filme)
        })

    } catch (erro) {
        console.error("Erro:", erro)
        mensagemVazia.hidden = false
        mensagemVazia.textContent = "Não foi possível carregar os filmes."
    }
}

function criarCard(filme) {
    const card = document.createElement("article")
    card.classList.add("card-filme")

    const capa = document.createElement("div")
    capa.classList.add("capa")

    const imagem = document.createElement("img")
    imagem.src = filme.imagem_url
    imagem.alt = "Capa do filme " + filme.nome
    imagem.addEventListener("error", () => {
        imagem.removeAttribute("src")
        imagem.alt = "Capa indisponível"
    })

    capa.appendChild(imagem)

    const info = document.createElement("div")
    info.classList.add("info-filme")

    const nome = document.createElement("h3")
    nome.textContent = filme.nome

    const categoria = document.createElement("p")
    categoria.textContent = "Categoria: " + filme.categoria

    const estudio = document.createElement("p")
    estudio.textContent = "Estúdio: " + filme.estudio

    const duracao = document.createElement("p")
    duracao.textContent = "Duração: " + filme.duracao + " minutos"

    const classificacao = document.createElement("p")
    classificacao.textContent = "Classificação: " + filme.classificacao

    const descricao = document.createElement("p")
    descricao.textContent = filme.descricao

    const acoes = document.createElement("div")
    acoes.classList.add("acoes-card")

    const botaoComprar = document.createElement("button")
    botaoComprar.textContent = "Comprar ingresso"

    botaoComprar.addEventListener("click", () => {
        alert("A compra de ingressos estará disponível em breve!")
    })

    acoes.appendChild(botaoComprar)

    info.append(
        nome,
        categoria,
        estudio,
        duracao,
        classificacao,
        descricao,
        acoes
    )

    card.append(capa, info)

    lista.appendChild(card)
}

carregarFilmes()
