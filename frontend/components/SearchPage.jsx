import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function SearchPage() {
    const [missionId, setMissionId] = useState("");
    const [operatorId, setOperatorId] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const searchMission = async () => {
        setError("");

        if (!missionId.trim() || !operatorId.trim()) {
            setError("Mission ID and Operator ID are required.");
            return;
        }

        try {
            const res = await axios.post("http://localhost:5000/api/search", {
                missionId,
                operatorId
            });

            const mission = res.data;

            if (mission.missionStatus.trim().toUpperCase() === "DISPATCHED") {
                navigate("/blocked", {
                    state: {
                        message:
                            "Mission already dispatched. Updates are not allowed."
                    }
                });
                return;
            }

            navigate("/details", {
                state: { mission, missionId, operatorId }
            });

        } catch (err) {
            navigate("/failure", {
                state: {
                    message: err.response?.data?.message || "Mission not found"
                }
            });
        }
    };

    return (
        <div className="container">
            <h1>Search Mission</h1>

            <label>Mission ID</label>
            <input
                placeholder="Enter Mission ID"
                value={missionId}
                onChange={(e) => setMissionId(e.target.value)}
            />

            <label>Operator ID</label>
            <input
                placeholder="Enter Operator ID"
                value={operatorId}
                onChange={(e) => setOperatorId(e.target.value)}
            />

            {error && <p className="inline-error">{error}</p>}

            <button onClick={searchMission}>Search Mission</button>
        </div>
    );
}

export default SearchPage;