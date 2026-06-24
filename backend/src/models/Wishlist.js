const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Wishlist = sequelize.define('Wishlist', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    sareeId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'sarees',
        key: 'id',
      },
    },
  }, {
    timestamps: true,
    tableName: 'wishlists',
    indexes: [
      {
        unique: true,
        fields: ['userId', 'sareeId'],
      },
    ],
  });

  return Wishlist;
};
