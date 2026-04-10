function HomePage() {
    return (
        <div className="container">
            <h1>Drone Delivery Mission Management</h1>

            <p className="home-text">
                Search, view, and update drone delivery mission records using
                Mission ID and Operator ID based on defined business rules.
            </p>

            <div className="info-box">
                <h3>Editable Fields</h3>
                <p>Delivery Window, Package Priority</p>

                <h3>Non-Editable Fields</h3>
                <p>Drone ID, Destination, Mission Status</p>

                <h3>Restriction</h3>
                <p>Updates are blocked when mission status is DISPATCHED.</p>
            </div>
        </div>
    );
}

export default HomePage;