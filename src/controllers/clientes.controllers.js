const clientes = require("../data/clientes.data");

const listar = (req, res) => {
    res.status(200).send(clientes).end();
};

const buscar = (req, res) => {
    const cpfCliente = req.params.cpf;

    var clienteEncontrado = "Não Encontrado";

    clientes.forEach((cliente, index) => {
        if(cliente.cpf === cpfCliente) {
            clienteEncontrado = cliente;
        }
    });
        res.send(clienteEncontrado).end();
};

const cadastrar = (req, res) => {
    const novoCliente = req.body;

    if (!novoCliente.cpf) {
        return res.status(400).send("ERRO: CPF é obrigatório!");
    }

    clientes.push(novoCliente);
    res.status(201).send("Cliente cadastrado com sucesso!");
};

module.exports = {
    listar,
    buscar,
    cadastrar
};