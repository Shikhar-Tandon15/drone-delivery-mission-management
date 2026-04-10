const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const app = express();

app.use(cors());
app.use(express.json());

/* DATABASE CONNECTION */
mongoose.connect("mongodb://127.0.0.1:27017/drone_mission_db")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

/* SCHEMA */
const missionSchema = new mongoose.Schema({
    missionId: {
        type: String,
        required: true
    },
    operatorId: {
        type: String,
        required: true
    },
    droneId: {
        type: String,
        required: true
    },
    destination: {
        type: String,
        required: true
    },
    deliveryWindow: {
        type: String,
        required: true
    },
    packagePriority: {
        type: String,
        required: true,
        enum: ["LOW", "MEDIUM", "HIGH", "URGENT"]
    },
    missionStatus: {
        type: String,
        required: true,
        enum: ["PLANNED", "READY", "ASSIGNED", "DISPATCHED", "DELIVERED"]
    }
});

const Mission = mongoose.model("Mission", missionSchema);

/* SEARCH API */
app.post("/api/search", async (req, res) => {
    try {
        let { missionId, operatorId } = req.body;

        if (!missionId || !operatorId) {
            return res.status(400).json({
                message: "Mission ID and Operator ID are required."
            });
        }

        missionId = missionId.trim();
        operatorId = operatorId.trim();

        const mission = await Mission.findOne({
            missionId,
            operatorId
        });

        if (!mission) {
            return res.status(404).json({
                message: "Mission not found."
            });
        }

        res.status(200).json(mission);

    } catch (err) {
        res.status(500).json({
            message: "Server error while searching mission."
        });
    }
});

/* UPDATE API */
app.put("/api/update/:missionId/:operatorId", async (req, res) => {
    try {
        const { missionId, operatorId } = req.params;
        let { deliveryWindow, packagePriority } = req.body;

        const mission = await Mission.findOne({
            missionId: missionId.trim(),
            operatorId: operatorId.trim()
        });

        if (!mission) {
            return res.status(404).json({
                message: "Mission not found."
            });
        }

        if (mission.missionStatus.trim().toUpperCase() === "DISPATCHED") {
            return res.status(403).json({
                message: "Mission already dispatched. Update not allowed."
            });
        }

        if (!deliveryWindow || !packagePriority) {
            return res.status(400).json({
                message: "Delivery Window and Package Priority are required."
            });
        }

        deliveryWindow = deliveryWindow.trim();
        packagePriority = packagePriority.trim().toUpperCase();

        const validPriorities = ["LOW", "MEDIUM", "HIGH", "URGENT"];

        if (!validPriorities.includes(packagePriority)) {
            return res.status(400).json({
                message: "Invalid Package Priority selected."
            });
        }

        mission.deliveryWindow = deliveryWindow;
        mission.packagePriority = packagePriority;

        await mission.save();

        res.status(200).json({
            message: "Mission updated successfully."
        });

    } catch (err) {
        res.status(500).json({
            message: "Server error while updating mission."
        });
    }
});

/* ROOT ROUTE */
app.get("/", (req, res) => {
    res.send("Drone Mission Management API Running");
});

/* SERVER START */
app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});