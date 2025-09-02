const Category = require('./Category');
const Product = require('./Products');

Category.hasMany(Product, {
    foreignKey: { name: "categoryId", allowNull: false },
    onDelete: "RESTRICT",
    onUpdate: "CASCADE"
});

Product.belongsTo(Category, {
    foreignKey: { name: "categoryId", allowNull: false }
});

module.exports = { Category, Product };