const ConsumoModel = require('../models/consumo.model');

class ConsumoController {
    static async getAll(req, res) {
        try { res.json(await ConsumoModel.findAll()); }
        catch (err) { res.status(500).json({ error: err.message }); }
    }
    static async getById(req, res) {
        try {
            const item = await ConsumoModel.findById(req.params.id);
            if (!item) return res.status(404).json({ message: 'Registro não encontrado' });
            res.json(item);
        } catch (err) { res.status(500).json({ error: err.message }); }
    }
    static async create(req, res) {
        try { res.status(201).json(await ConsumoModel.create(req.body)); }
        catch (err) { res.status(500).json({ error: err.message }); }
    }
    static async update(req, res) {
        try { res.json(await ConsumoModel.update(req.params.id, req.body)); }
        catch (err) { res.status(500).json({ error: err.message }); }
    }
    static async delete(req, res) {
        try { await ConsumoModel.delete(req.params.id); res.status(204).send(); }
        catch (err) { res.status(500).json({ error: err.message }); }
    }
}

module.exports = ConsumoController;
