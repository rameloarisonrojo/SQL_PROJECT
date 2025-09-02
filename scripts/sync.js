const sequelize = require('../database');
require('../models');

(async() => {
    try {
        await sequelize.authenticate();
        console.log("Connexion OK ! ");
        await sequelize.sync({ force: true });
        console.log("Table synchronisée (force : true)");
        process.exit(0);
    } catch (error) {
        console.error("Erreur sync : ", error);
        process.exit(1);
    }
})();