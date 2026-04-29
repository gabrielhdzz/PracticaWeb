const db = require('../config/db');

const guardarPedido = (paypal_order_id, total, productos, status) => {
    return new Promise((resolve, reject) => {
        const sql = `INSERT INTO pedidos (paypal_order_id, total, productos, status) VALUES (?, ?, ?, ?)`;
        db.query(sql, [paypal_order_id, total, JSON.stringify(productos), status], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

module.exports = { guardarPedido };