module.exports = (sequelize, DataTypes) => {
  const Flight = sequelize.define("Flight", {
    flight_id: {
      type: DataTypes.STRING,
      allowNull: false,
      primaryKey: true
    },
    flight: {
      type: DataTypes.STRING,
      allowNull: false
    },
    member: {
      type: DataTypes.STRING,
      allowNull: false
    },
    departure: {
      type: DataTypes.STRING,
      allowNull: false
    },
    arrival: {
      type: DataTypes.STRING,
      allowNull: false
    },
    departure_time: {
      type: DataTypes.DATE,
      allowNull: false
    },
    available_seat: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false
    }
  })

  Flight.associate = (models) => {
    Flight.hasMany(models.Booking, { foreignKey: 'flight_id' })
  }

  return Flight
}
