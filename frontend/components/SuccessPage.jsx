import { useLocation, useNavigate } from "react-router-dom";

function SuccessPage() {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <div className="container">
            <h1>Success</h1>

            <div className="success-box">
                {location.state?.message}
            </div>

            <button
                className="small-btn"
                onClick={() => navigate("/")}
            >
                Go Home
            </button>
        </div>
    );
}

export default SuccessPage;