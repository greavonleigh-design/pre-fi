module.exports = (sequelize, Datatypes) => {
    const Passenger = sequelize.define("Passenger", {
        passenger_id: {
            type: Datatypes.STRING,
            allowNull: false
        },
        full_name: {
            type: Datatypes.STRING,
            allowNull: false
        },
        email: {
            type: Datatypes.STRING,
            allowNull: false
        },
        phone: {
            type: Datatypes.STRING,
            allowNull: false
        }
    })

    Passenger.associate =  (models)=>{
        Passenger.hasMany(models.Booking)
    }
    return Passenger
}