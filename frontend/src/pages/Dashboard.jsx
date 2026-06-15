import "./Dashboard.css";

function Dashboard() {
    return (
        <div className="dashboard-container">
            <h1>CareerFlow Dashboard</h1>

            <div className="stats-container">
                <div className="stat-card">
                    <h2>0</h2>
                    <p>Total Applications</p>
                </div>

                <div className="stat-card">
                    <h2>0</h2>
                    <p>Interviews</p>
                </div>

                <div className="stat-card">
                    <h2>0</h2>
                    <p>Offers</p>
                </div>
            </div>

            <div className="jobs-section">
                <h2>Recent Jobs</h2>

                <button>
                    + Add Job
                </button>
            </div>
        </div>
    );
}

export default Dashboard;