const pedidos = require("../data/pedidos.data");

const listar = (req, res) => {
    res.status(200).send(pedidos).end();
};

const buscar = (req, res) => {
    const idPedido = req.params.id;

    var pedidoEncontrado = "Não Encontrado";

    pedidos.forEach((pedido, index) => {
        if(pedido.id === idPedido) {
            pedidoEncontrado = pedido;
        }
    });

        res.send(pedidoEncontrado).end();
};

const cadastrar = (req, res) => {
    const novoPedido = req.body;

    if (!novoPedido.quantidade || novoPedido.quantidade <= 0) {
        res.status(400).send("A quantidade deve ser maior que zero").end();
    }
    novoPedido.status = "Pendente";

    pedidos.push(novoPedido);
    res.status(201).send("Pedido cadastrado com sucesso!").end();
};


const atualizar = (req, res) => {
    const idPedido = req.params.status;
    const novosDados = req.body;

    var indice = -1;

    pedidos.forEach((pedido, index) => {
        if(pedido.id === idPedido) indice = index;
    });

    if(indice === -1) {
        res.status(404).end();
    } else {
        Object.keys(novosDados).forEach((key) => {
            pedidos[indice][key] = novosDados[key];
    });
        res.status(204).end();
    }
};

module.exports = {
    listar,
    buscar,
    cadastrar,
    atualizar
};