const db = require('../config/db');

class ConsumoModel {
    static async findAll() {
        const [rows] = await db.query('SELECT * FROM consumo');
        return rows;
    }
    static async findById(id) {
        const [rows] = await db.query('SELECT * FROM consumo WHERE id = ?', [id]);
        return rows[0];
    }
    static async create(data) {
        const { usuarioId, local, equipamento, consumoKwh, mesReferencia, status } = data;
        const [result] = await db.query('INSERT INTO consumo (usuarioId, local, equipamento, consumoKwh, mesReferencia, status) VALUES (?, ?, ?, ?, ?, ?)', [usuarioId, local, equipamento, consumoKwh, mesReferencia, status]);
        return { id: result.insertId, ...data };
    }
    static async update(id, data) {
        const { usuarioId, local, equipamento, consumoKwh, mesReferencia, status } = data;
        await db.query('UPDATE consumo SET usuarioId = ?, local = ?, equipamento = ?, consumoKwh = ?, mesReferencia = ?, status = ? WHERE id = ?', [usuarioId, local, equipamento, consumoKwh, mesReferencia, status, id]);
        return { id: id, ...data };
    }
    static async delete(id) {
        await db.query('DELETE FROM consumo WHERE id = ?', [id]);
    }
}

module.exports = ConsumoModel;
