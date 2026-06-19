import { useEffect, useState } from "react";
import "./Dashboard.css";


function Dashboard() {
    const [jobs, setJobs] = useState([]);

    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [status, setStatus] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            window.location.href = "/";
            return;
        }

        fetchJobs();
    }, []);

    function handleLogout() {
        localStorage.removeItem("token");
        window.location.href = "/";
    }

    async function fetchJobs() {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/jobs",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();
            setJobs(data);

        } catch (error) {
            console.error(error);
        }
    }

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5000/jobs",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },

                    body: JSON.stringify({
                        company,
                        role,
                        status,
                    }),
                }
            );

            const newJob = await response.json();

            setJobs([...jobs, newJob]);

            setCompany("");
            setRole("");
            setStatus("");

        } catch (error) {
            console.error(error);
        }
    }

    async function handleDelete(id) {
        try {
            await fetch(
                `http://localhost:5000/jobs/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            setJobs(
                jobs.filter(
                    (job) => job.id !== id
                )
            );

        } catch (error) {
            console.error(error);
        }
    }

    async function handleStatusChange(id, newStatus) {
        try {
            const response = await fetch(
                `http://localhost:5000/jobs/${id}`,
                {
                    method: "PATCH",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },

                    body: JSON.stringify({
                        status: newStatus,
                    }),
                }
            );

            const updatedJob = await response.json();

            setJobs(
                jobs.map((job) =>
                    job.id === id
                        ? updatedJob
                        : job
                )
            );

        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="dashboard-container">

            <div className="dashboard-header">
                <h1>CareerFlow Dashboard</h1>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>

            <div className="stats-container">
                <div className="stat-card">
                    <h2>{jobs.length}</h2>
                    <p>Total Jobs</p>
                </div>

                <div className="stat-card">
                    <h2>
                        {
                            jobs.filter(
                                (job) =>
                                    job.status === "Interview"
                            ).length
                        }
                    </h2>
                    <p>Interviews</p>
                </div>

                <div className="stat-card">
                    <h2>
                        {
                            jobs.filter(
                                (job) =>
                                    job.status === "Offer"
                            ).length
                        }
                    </h2>
                    <p>Offers</p>
                </div>

                <div className="stat-card">
                    <h2>
                        {
                            jobs.filter(
                                (job) =>
                                    job.status === "Rejected"
                            ).length
                        }
                    </h2>
                    <p>Rejected</p>
                </div>
            </div>

            <div className="add-job-section">
                <h2>Add New Job</h2>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Company"
                        value={company}
                        onChange={(e) =>
                            setCompany(e.target.value)
                        }
                        required
                    />

                    <br />
                    <br />

                    <input
                        type="text"
                        placeholder="Role"
                        value={role}
                        onChange={(e) =>
                            setRole(e.target.value)
                        }
                        required
                    />

                    <br />
                    <br />

                    <select
                        value={status}
                        onChange={(e) =>
                            setStatus(e.target.value)
                        }
                        required
                    >
                        <option value="">
                            Select Status
                        </option>

                        <option value="Applied">
                            Applied
                        </option>

                        <option value="Interview">
                            Interview
                        </option>

                        <option value="Offer">
                            Offer
                        </option>

                        <option value="Rejected">
                            Rejected
                        </option>
                    </select>

                    <br />
                    <br />

                    <button type="submit">
                        Add Job
                    </button>
                </form>
            </div>

          <div className="jobs-section">
    <h2>Job Applications</h2>

    <input
        type="text"
        placeholder="Search company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
    />

    <br />
    <br />

    {jobs
    .filter((job) =>
        job.company
            .toLowerCase()
            .includes(search.toLowerCase())
    )
    .map((job) => (
        <div
            className="job-card"
            key={job.id}
        >
            ...
        </div>
))}

                {jobs.map((job) => (
                    <div
                        className="job-card"
                        key={job.id}
                    >
                        <h3>{job.company}</h3>

                        <p>{job.role}</p>

                        <p>
                            Status:
                            <span
                                className={`status ${job.status.toLowerCase()}`}
                                style={{
                                    marginLeft: "10px",
                                }}
                            >
                                {job.status}
                            </span>
                        </p>

                        <select
                            value={job.status}
                            onChange={(e) =>
                                handleStatusChange(
                                    job.id,
                                    e.target.value
                                )
                            }
                        >
                            <option value="Applied">
                                Applied
                            </option>

                            <option value="Interview">
                                Interview
                            </option>

                            <option value="Offer">
                                Offer
                            </option>

                            <option value="Rejected">
                                Rejected
                            </option>
                        </select>

                        <br />
                        <br />

                        <button
                            onClick={() =>
                                handleDelete(job.id)
                            }
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>

        </div>
    );
}

export default Dashboard;