import { useLocation, useNavigate } from "react-router-dom";

function FailurePage() {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <div className="container">
            <h1>Failure</h1>

            <div className="failure-box">
                {location.state?.message}
            </div>

            <button
                className="small-btn"
                onClick={() => navigate("/search")}
            >
                Try Again
            </button>
        </div>
    );
}

export default FailurePage;