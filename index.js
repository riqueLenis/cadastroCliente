const express = require("express");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
app.use(bodyParser.json());

app.get("/clientes", (req, res) => {
    db.query("SELECT * FROM clientes", (err, results) => {
        if (err) return res.status(500).json({
            erro: err
        });
        res.json(results);
    });
});

app.post("/clientes", (req, res) => {
    const {
        nome,
        email
    } = req.body;
    db.query("INSERT INTO clientes (nome, email) VALUES (?, ?)", [nome, email], (err, result) => {
        if (err) return res.status(500).json({
            erro: err
        });
        res.json({
            id: result.insertId,
            nome,
            email
        });
    });
});

app.put("/clientes/:id", (req, res) => {
    const {
        id
    } = req.params;
    const {
        nome,
        email
    } = req.body;
    db.query("UPDATE clientes SET nome=?, email=? WHERE id=?", [nome, email, id], (err) => {
        if (err) return res.status(500).json({
            erro: err
        });
        res.json({
            mensagem: "Cliente atualizado com sucesso!"
        });
    });
});

app.delete("/clientes/:id", (req, res) => {
    const {
        id
    } = req.params;
    db.query("DELETE FROM clientes WHERE id=?", [id], (err) => {
        if (err) return res.status(500).json({
            erro: err
        });
        res.json({
            mensagem: "Cliente removido com sucesso!"
        });
    });
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});