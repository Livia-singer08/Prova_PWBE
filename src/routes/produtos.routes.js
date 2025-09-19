const express = require("express");
const router = express.Router();

const ProdutosControllers = require("../controllers/produtos.controllers");

router.get("/produtos", ProdutosControllers.listar);
router.get("/produtos/:id", ProdutosControllers.buscar);
router.post("/produtos", ProdutosControllers.cadastrar);
router.delete("/produtos/:id", ProdutosControllers.apagar);
router.patch("/produtos/:id", ProdutosControllers.atualizar);

module.exports = router;