const { Sequelize } = require('sequelize');
const config = require('../config/database');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(dbConfig);

const db = {};

// Import models
db.User = require('./User')(sequelize);
db.Saree = require('./Saree')(sequelize);
db.Order = require('./Order')(sequelize);
db.Review = require('./Review')(sequelize);
db.Wishlist = require('./Wishlist')(sequelize);

// Define associations
db.User.hasMany(db.Order, { foreignKey: 'userId', onDelete: 'CASCADE' });
db.Order.belongsTo(db.User, { foreignKey: 'userId' });

db.User.hasMany(db.Review, { foreignKey: 'userId', onDelete: 'CASCADE' });
db.Review.belongsTo(db.User, { foreignKey: 'userId' });

db.Saree.hasMany(db.Review, { foreignKey: 'sareeId', onDelete: 'CASCADE' });
db.Review.belongsTo(db.Saree, { foreignKey: 'sareeId' });

db.User.belongsToMany(db.Saree, {
  through: db.Wishlist,
  foreignKey: 'userId',
  otherKey: 'sareeId',
});
db.Saree.belongsToMany(db.User, {
  through: db.Wishlist,
  foreignKey: 'sareeId',
  otherKey: 'userId',
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
