import { useLocation, useNavigate } from "react-router-dom";

function DetailsPage() {
    const location = useLocation();
    const navigate = useNavigate();

    const { mission, missionId, operatorId } = location.state || {};

    if (!mission) return navigate("/search");

    return (
        <div className="container">
            <h1>Mission Details</h1>

            <div className="card">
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

                <p><b>Delivery Window:</b> {mission.deliveryWindow}</p>
                <p><b>Package Priority:</b> {mission.packagePriority}</p>
            </div>

            <button
                onClick={() =>
                    navigate("/update", {
                        state: { mission, missionId, operatorId }
                    })
                }
            >
                Proceed to Update
            </button>
        </div>
    );
}

export default DetailsPage;