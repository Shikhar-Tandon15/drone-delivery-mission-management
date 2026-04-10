import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

function UpdatePage() {
    const location = useLocation();
    const navigate = useNavigate();

    const { mission, missionId, operatorId } = location.state || {};

    const [deliveryWindow, setDeliveryWindow] = useState(
        mission?.deliveryWindow || ""
    );

    const [packagePriority, setPackagePriority] = useState(
        mission?.packagePriority || "LOW"
    );

    const [error, setError] = useState("");

    if (!mission) {
        return <div className="container">No mission data found.</div>;
    }

    const updateMission = async () => {
        setError("");

        if (!deliveryWindow.trim()) {
            setError("Delivery Window is required.");
            return;
        }

        try {
            const res = await axios.put(
                `http://localhost:5000/api/update/${missionId}/${operatorId}`,
                {
                    deliveryWindow: deliveryWindow.trim(),
                    packagePriority
                }
            );

            navigate("/success", {
                state: {
                    message: res.data.message
                }
            });

        } catch (err) {
            navigate("/failure", {
                state: {
                    message:
                        err.response?.data?.message || "Update failed."
                }
            });
        }
    };

    return (
        <div className="container">
            <h1>Update Mission</h1>

            <div className="readonly-box">
                <p><b>Drone ID:</b> {mission.droneId}</p>
                <p><b>Destination:</b> {mission.destination}</p>

                <p>
                    <b>Status:</b>
                    <span
                        className={`status-badge status-${mission.missionStatus.toLowerCase()}`}
                    >
                        {mission.missionStatus}
                    </span>
                </p>
            </div>

            <label>Delivery Window</label>
            <input
                value={deliveryWindow}
                onChange={(e) => setDeliveryWindow(e.target.value)}
                placeholder="Enter Delivery Window"
            />

            <label>Package Priority</label>
            <select
                value={packagePriority}
                onChange={(e) => setPackagePriority(e.target.value)}
            >
                <option value="LOW">LOW</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HIGH">HIGH</option>
                <option value="URGENT">URGENT</option>
            </select>

            {error && (
                <p className="inline-error">{error}</p>
            )}

            <button onClick={updateMission}>
                Update Mission
            </button>
        </div>
    );
}

export default UpdatePage;