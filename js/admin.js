
const API = "http://localhost:3000/filmes"

const formFilme = document.getElementById("formFilme")
const tabelaFilmes = document.getElementById("tabelaFilmes")
const mensagemVazia = document.getElementById("mensagemVazia")

const filmeId = document.getElementById("filmeId")
const tituloFormulario = document.getElementById("tituloFormulario")
const btnSalvar = document.getElementById("btnSalvar")
const btnCancelar = document.getElementById("btnCancelar")

async function carregarFilmes() {
    try {
        const resposta = await fetch(API)

        if (!resposta.ok) {
            throw new Error("Erro ao carregar filmes")
        }

        const filmes = await resposta.json()

        tabelaFilmes.innerHTML = ""

        if (filmes.length === 0) {
            mensagemVazia.textContent = "Nenhum filme cadastrado."
            return
        }

        mensagemVazia.textContent = ""

        filmes.forEach(filme => {
            const linha = document.createElement("tr")

            const id = document.createElement("td")
            id.textContent = filme.id

            const nome = document.createElement("td")
            nome.textContent = filme.nome

            const categoria = document.createElement("td")
            categoria.textContent = filme.categoria

            const estudio = document.createElement("td")
            estudio.textContent = filme.estudio

            const duracao = document.createElement("td")
            duracao.textContent = filme.duracao + " min"

            const acoes = document.createElement("td")

            const btnEditar = document.createElement("button")
            btnEditar.textContent = "Editar"
            btnEditar.type = "button"
            btnEditar.addEventListener("click", () => editarFilme(filme))

            const btnExcluir = document.createElement("button")
            btnExcluir.textContent = "Excluir"
            btnExcluir.type = "button"
            btnExcluir.addEventListener("click", () => excluirFilme(filme.id))

            acoes.append(btnEditar, btnExcluir)

            linha.append(id, nome, categoria, estudio, duracao, acoes)

            tabelaFilmes.appendChild(linha)
        })

    } catch (erro) {
        console.error(erro)
        mensagemVazia.textContent = "Não foi possível carregar os filmes."
    }
}

formFilme.addEventListener("submit", async (evento) => {
    evento.preventDefault()

    const dados = {
        nome: document.getElementById("nome").value,
        categoria: document.getElementById("categoria").value,
        descricao: document.getElementById("descricao").value,
        estudio: document.getElementById("estudio").value,
        duracao: Number(document.getElementById("duracao").value),
        imagem_url: document.getElementById("imagem_url").value,
        data_lancamento: document.getElementById("data_lancamento").value || null,
        classificacao: document.getElementById("classificacao").value
    }

    try {
        let resposta

        if (filmeId.value) {
            resposta = await fetch(`${API}/${filmeId.value}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dados)
            })
        } else {
            resposta = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dados)
            })
        }

        if (!resposta.ok) {
            throw new Error("Erro ao salvar filme")
        }

        alert(filmeId.value ? "Filme atualizado com sucesso!" : "Filme cadastrado com sucesso!")

        limparFormulario()
        carregarFilmes()

    } catch (erro) {
        console.error(erro)
        alert("Não foi possível salvar o filme.")
    }
})

function editarFilme(filme) {
    filmeId.value = filme.id

    document.getElementById("nome").value = filme.nome
    document.getElementById("categoria").value = filme.categoria
    document.getElementById("descricao").value = filme.descricao
    document.getElementById("estudio").value = filme.estudio
    document.getElementById("duracao").value = filme.duracao
    document.getElementById("imagem_url").value = filme.imagem_url

    document.getElementById("data_lancamento").value =
        filme.data_lancamento
            ? String(filme.data_lancamento).slice(0, 10)
            : ""

    document.getElementById("classificacao").value = filme.classificacao

    tituloFormulario.textContent = "Editar filme"
    btnSalvar.textContent = "Salvar alterações"
    btnCancelar.hidden = false

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
}

async function excluirFilme(id) {
    const confirmar = confirm("Deseja realmente excluir este filme?")

    if (!confirmar) return

    try {
        const resposta = await fetch(`${API}/${id}`, {
            method: "DELETE"
        })

        if (!resposta.ok) {
            throw new Error("Erro ao excluir filme")
        }

        alert("Filme excluído com sucesso!")

        carregarFilmes()

    } catch (erro) {
        console.error(erro)
        alert("Não foi possível excluir o filme.")
    }
}

function limparFormulario() {
    formFilme.reset()
    filmeId.value = ""

    tituloFormulario.textContent = "Cadastrar novo filme"
    btnSalvar.textContent = "Cadastrar filme"
    btnCancelar.hidden = true
}

btnCancelar.addEventListener("click", limparFormulario)

carregarFilmes()
