const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/drone_mission_db")
    .then(() => console.log("MongoDB Connected for Seeding"))
    .catch((err) => console.log(err));

const missionSchema = new mongoose.Schema({
    missionId: String,
    operatorId: String,
    droneId: String,
    destination: String,
    deliveryWindow: String,
    packagePriority: String,
    missionStatus: String
});

const Mission = mongoose.model("Mission", missionSchema);

async function seedDatabase() {
    try {
        await Mission.deleteMany();

        await Mission.insertMany([
            {
                missionId: "M101",
                operatorId: "O201",
                droneId: "DR001",
                destination: "Chennai Port",
                deliveryWindow: "10AM - 12PM",
                packagePriority: "HIGH",
                missionStatus: "PLANNED"
            },
            {
                missionId: "M102",
                operatorId: "O202",
                droneId: "DR002",
                destination: "Anna Nagar",
                deliveryWindow: "12PM - 2PM",
                packagePriority: "MEDIUM",
                missionStatus: "DISPATCHED"
            },
            {
                missionId: "M103",
                operatorId: "O203",
                droneId: "DR003",
                destination: "Velachery",
                deliveryWindow: "3PM - 5PM",
                packagePriority: "LOW",
                missionStatus: "PLANNED"
            },
            {
                missionId: "M104",
                operatorId: "O204",
                droneId: "DR004",
                destination: "Tambaram",
                deliveryWindow: "9AM - 11AM",
                packagePriority: "URGENT",
                missionStatus: "READY"
            },
            {
                missionId: "M105",
                operatorId: "O205",
                droneId: "DR005",
                destination: "Airport Cargo",
                deliveryWindow: "1PM - 4PM",
                packagePriority: "HIGH",
                missionStatus: "ASSIGNED"
            },
            {
                missionId: "M106",
                operatorId: "O206",
                droneId: "DR006",
                destination: "OMR Tech Park",
                deliveryWindow: "4PM - 6PM",
                packagePriority: "MEDIUM",
                missionStatus: "PLANNED"
            },
            {
                missionId: "M107",
                operatorId: "O207",
                droneId: "DR007",
                destination: "Marina Beach",
                deliveryWindow: "7AM - 9AM",
                packagePriority: "LOW",
                missionStatus: "DELIVERED"
            },
            {
                missionId: "M108",
                operatorId: "O208",
                droneId: "DR008",
                destination: "T Nagar",
                deliveryWindow: "11AM - 1PM",
                packagePriority: "URGENT",
                missionStatus: "DISPATCHED"
            },
            {
                missionId: "M109",
                operatorId: "O209",
                droneId: "DR009",
                destination: "Guindy Industrial Estate",
                deliveryWindow: "2PM - 5PM",
                packagePriority: "HIGH",
                missionStatus: "READY"
            },
            {
                missionId: "M110",
                operatorId: "O210",
                droneId: "DR010",
                destination: "Adyar",
                deliveryWindow: "5PM - 7PM",
                packagePriority: "MEDIUM",
                missionStatus: "PLANNED"
            }
        ]);

        console.log("Database Seeded Successfully");
        process.exit();

    } catch (err) {
        console.log("Seeding Error:", err);
        process.exit(1);
    }
}

seedDatabase();