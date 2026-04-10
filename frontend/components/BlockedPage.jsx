import { useLocation, useNavigate } from "react-router-dom";

function BlockedPage() {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <div className="container">
            <h1>Update Blocked</h1>

            <div className="blocked-box">
                {location.state?.message}
            </div>

            <button
                className="small-btn"
                onClick={() => navigate("/search")}
            >
                Back to Search
            </button>
        </div>
    );
}

export default BlockedPage;