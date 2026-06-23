import React, { useState } from "react";
import "./App.css";
import JobList from "./Components/JobList";
import SearchFilter from "./Components/SearchFilter";
import BookmarkList from "./Components/BookmarkList";

function App() {
  const jobsData = [
    {
      id: 1,
      company: "TCS",
      role: "Software Developer",
      location: "Chennai",
      salary: "4.5 LPA",
      description: "Develop and maintain software applications."
    },
    {
      id: 2,
      company: "Infosys",
      role: "Web Developer",
      location: "Coimbatore",
      salary: "5 LPA",
      description: "Build and maintain websites."
    },
    {
      id: 3,
      company: "Wipro",
      role: "Tester",
      location: "Bangalore",
      salary: "4 LPA",
      description: "Test applications and report bugs."
    }
  ];

  const [searchRole, setSearchRole] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [bookmarks, setBookmarks] = useState([]);

  const filteredJobs = jobsData.filter(
    (job) =>
      job.role.toLowerCase().includes(searchRole.toLowerCase()) &&
      job.location.toLowerCase().includes(searchLocation.toLowerCase())
  );

  const saveJob = (job) => {
    if (!bookmarks.find((item) => item.id === job.id)) {
      setBookmarks([...bookmarks, job]);
    }
  };

  return (
    <div className="container">
      <h1>Job Portal</h1>

      <input
        type="text"
        placeholder="Search by Role"
        value={searchRole}
        onChange={(e) => setSearchRole(e.target.value)}
      />

      <input
        type="text"
        placeholder="Filter by Location"
        value={searchLocation}
        onChange={(e) => setSearchLocation(e.target.value)}
      />

      <h2>Available Jobs</h2>

      {filteredJobs.map((job) => (
        <div className="card" key={job.id}>
          <h3>{job.company}</h3>
          <p><b>Role:</b> {job.role}</p>
          <p><b>Location:</b> {job.location}</p>
          <p><b>Salary:</b> {job.salary}</p>
          <p><b>Description:</b> {job.description}</p>

          <button onClick={() => saveJob(job)}>
            Save Job
          </button>
        </div>
      ))}

      <h2>Bookmarked Jobs</h2>

      <ul>
        {bookmarks.map((job) => (
          <li key={job.id}>
            {job.company} - {job.role}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;