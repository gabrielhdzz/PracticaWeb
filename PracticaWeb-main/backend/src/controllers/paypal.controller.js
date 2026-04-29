const { PAYPAL_API, PAYPAL_CLIENT_ID, PAYPAL_SECRET } = process.env;
const { guardarPedido } = require('../models/pedidoModel');

const getAccessToken = async () => {
  const credentials = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_SECRET}`).toString('base64');
  
  const response = await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });

  const data = await response.json();
  return data.access_token;
};

const createOrder = async (req, res) => {
  try {
    const { items, total } = req.body;
    const accessToken = await getAccessToken();

    const response = await fetch(`${PAYPAL_API}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [{
          amount: {
            currency_code: 'MXN',
            value: total.toFixed(2)
          }
        }]
      })
    });

    const order = await response.json();
    res.json(order);
  } catch (error) {
    console.error('Error al crear orden:', error);
    res.status(500).json({ error: 'Error al crear la orden de PayPal' });
  }
};

const captureOrder = async (req, res) => {
  try {
    const { orderId } = req.body;
    const accessToken = await getAccessToken();

    const response = await fetch(`${PAYPAL_API}/v2/checkout/orders/${orderId}/capture`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();
    if (data.status === 'COMPLETED') {
  const total = parseFloat(data.purchase_units?.[0]?.payments?.captures?.[0]?.amount?.value || 0);
  await guardarPedido(data.id, total, req.body.productos || [], data.status);
}
    res.json(data);
  } catch (error) {
    console.error('Error al capturar orden:', error);
    res.status(500).json({ error: 'Error al capturar el pago' });
  }
};

module.exports = { createOrder, captureOrder };