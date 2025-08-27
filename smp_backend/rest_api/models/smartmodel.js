const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: "./config.env" }); 


mongoose.connect(process.env.CONN_STR)
.then((conn) => {
    console.log("DB Connection Successful");
})
.catch((err) => {
    console.log("Some error has occurred:", err);
});


const smartschema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please fill in the name"]
    },
    carno: {
        type: Number,
        required: [true, "Please fill in the car number"]
    },
    slotno: {
        type: Number,
        unique: true
    },
    expiryTime: {
        type: Date,
        required: true
    }
});


const smart = mongoose.model("smart", smartschema);


function removeExpiredBookings() {
    const currentTime = new Date();

    
    smart.deleteMany({ expiryTime: { $lt: currentTime } })
        .then(result => {
            if (result.deletedCount > 0) {
                console.log(`${result.deletedCount} expired bookings removed.`);
            }
        })
        .catch(err => {
            console.error('Error while removing expired bookings:', err);
        });
}


setInterval(removeExpiredBookings, 60 * 1000);

module.exports = smart;
