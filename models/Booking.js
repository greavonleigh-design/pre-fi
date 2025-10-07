module.exports = (sequelize, DataTypes) => {
  const Booking = sequelize.define("Booking", {
    booking_id: {
      type: DataTypes.STRING,
      allowNull: false,
      primaryKey: true
    },
    passenger_id: {
      type: DataTypes.STRING,
      allowNull: false
    },
    flight_id: {
      type: DataTypes.STRING,
      allowNull: false
    },
    booking_date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    seat_number: {
      type: DataTypes.STRING,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false
    }
  })

  Booking.associate = (models) => {
    Booking.belongsTo(models.Passenger, { foreignKey: 'passenger_id' })
    Booking.belongsTo(models.Flight, { foreignKey: 'flight_id' })
  }

  return Booking
}
