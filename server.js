const express = require('express');

const app = express();

app.use(express.json());

function calculateShipping(isPremium, items) {

    if (isPremium) {
        return 0;
    }

    return 5 + items;
}

function applyPromo(total, promoCode) {

    if (promoCode === "SUMMER") {
        return total - (total * 0.2);
    }

    return total;
}

function applyBulkDiscount(total, items) {

    if (total > 100 && items > 3) {
        return total - (total * 0.05);
    }

    return total;
}

function calculateDelay(hasOutOfStock, preOrder) {

    if (hasOutOfStock) {

        if (preOrder) {
            return 12;
        }

        throw new Error("Item out of stock");
    }

    return 2;
}

app.get('/', (req, res) => {
    res.send('Mon serveur fonctionne');
});

app.post('/api/checkout', (req, res) => {

    try {

        const {
            isPremium,
            promoCode,
            total,
            items,
            hasOutOfStock,
            preOrder
        } = req.body;

        let finalTotal = total;

        const shipping = calculateShipping(isPremium, items);

        finalTotal = applyPromo(finalTotal, promoCode);

        finalTotal = applyBulkDiscount(finalTotal, items);

        const delay = calculateDelay(hasOutOfStock, preOrder);

        finalTotal += shipping;

        res.json({
            total: finalTotal,
            shipping,
            delay
        });

    } catch (error) {

        res.status(400).json({
            error: error.message
        });

    }

});

app.listen(3000, () => {
    console.log('Serveur démarré sur le port 3000');
});