const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Mon serveur fonctionne');
});

app.post('/api/checkout', (req, res) => {

    const {
        isPremium,
        promoCode,
        total,
        items,
        hasOutOfStock,
        preOrder
    } = req.body;

    let finalTotal = total;
    let shipping = 0;
    let delay = 2;

    if (isPremium) {
        shipping = 0;
    } else {

        shipping = 5;

        if (items > 0) {
            shipping += items;
        }
    }

    if (promoCode === "SUMMER") {
        finalTotal = finalTotal - (finalTotal * 0.2);
    }

    if (finalTotal > 100 && items > 3) {
        finalTotal = finalTotal - (finalTotal * 0.05);
    }

    if (hasOutOfStock) {

        if (preOrder) {
            delay += 10;
        } else {

            return res.status(400).json({
                error: "Item out of stock"
            });

        }
    }

    finalTotal += shipping;

    res.json({
        total: finalTotal,
        shipping,
        delay
    });

});

app.listen(3000, () => {
  console.log('Serveur démarré sur le port 3000');
});