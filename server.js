
const express = require("express")
const cors = require("cors")
const mysql = require("mysql2")

const app = express()

app.use(cors())
app.use(express.json())

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_geekstore"
})

db.connect((erro) => {
    if (erro) {
        console.log("Erro ao conectar ao banco:", erro)
        return
    }

    console.log("Banco de dados conectado!")
})


app.get("/", (req, res) => {
    res.send("API TeleMax funcionando!")
})

app.get("/filmes", (req, res) => {
    const sql = "SELECT * FROM filmes"

    db.query(sql, (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro)
        }

        res.json(resultado)
    })
})

app.post("/filmes", (req, res) => {
    const {
        nome,
        categoria,
        descricao,
        estudio,
        duracao,
        imagem_url,
        data_lancamento,
        classificacao
    } = req.body

    const sql = `
        INSERT INTO filmes
        (nome, categoria, descricao, estudio, duracao, imagem_url, data_lancamento, classificacao)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `

    const valores = [
        nome,
        categoria,
        descricao,
        estudio,
        duracao,
        imagem_url,
        data_lancamento || null,
        classificacao
    ]

    db.query(sql, valores, (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro)
        }

        res.status(201).json({
            mensagem: "Filme cadastrado com sucesso!",
            id: resultado.insertId
        })
    })
})

app.put("/filmes/:id", (req, res) => {
    const { id } = req.params

    const {
        nome,
        categoria,
        descricao,
        estudio,
        duracao,
        imagem_url,
        data_lancamento,
        classificacao
    } = req.body

    const sql = `
        UPDATE filmes SET
        nome = ?,
        categoria = ?,
        descricao = ?,
        estudio = ?,
        duracao = ?,
        imagem_url = ?,
        data_lancamento = ?,
        classificacao = ?
        WHERE id = ?
    `

    const valores = [
        nome,
        categoria,
        descricao,
        estudio,
        duracao,
        imagem_url,
        data_lancamento || null,
        classificacao,
        id
    ]

    db.query(sql, valores, (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro)
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Filme não encontrado!"
            })
        }

        res.json({
            mensagem: "Filme atualizado com sucesso!"
        })
    })
})

app.delete("/filmes/:id", (req, res) => {
    const { id } = req.params

    const sql = "DELETE FROM filmes WHERE id = ?"

    db.query(sql, [id], (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro)
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Filme não encontrado!"
            })
        }

        res.json({
            mensagem: "Filme excluído com sucesso!"
        })
    })
})

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000")
})
