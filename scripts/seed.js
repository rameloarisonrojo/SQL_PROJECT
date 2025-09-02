const sequelize = require('../database');
const { Category, Product } = require('../models');

(async () => {
    try {
        await sequelize.sync();
        const [ electronics, clothing ] = await Promise.all([
            Category.create({ name: "Electronique", description: "Appareils et gadgets" }),
            Category.create({ name: "Vêtements", description: "Hauts, bas, etc." })
        ]);

        await Product.bulkCreate([
            { name: "Smartphone", price: 499.99, categoryId: electronics.id },
            { name: "Ordinateur portable", price: 999.99, categoryId: electronics.id },
            { name: "T-shirt", price: 19.99, categoryId: clothing.id }
        ]);

        console.log("Données de test insérées");
        process.exit(0);
    } catch (error) {
        console.error("Erreur seed : ", error);
        process.exit(1);
    }
})();