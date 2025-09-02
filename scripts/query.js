const sequelize = require('../database');
const { Product, Category } = require('../models');

(async () => {
    try {
        const products = await Product.findAll({
            include: { model: Category, attributes: ["id", "name"] },
            order: [["id", "ASC"]]
        });

        console.log("\n Products with Category : ");
        console.log(JSON.stringify(products, null, 2));

        const categories = await Category.findAll({
            include: { model: Product, attributes: ["id", "name", "price"] },
            order: [["id", "ASC"]]
        });

        console.log("\n Categories with Products : ");
        console.log(JSON.stringify(categories, null, 2));

        process.exit(0);
    } catch (error) {
        console.error("Erreur query : ", error);
        process.exit(1);
    }
})();