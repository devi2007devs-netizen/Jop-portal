import React from "react";

function JobCard({ job, saveJob }) {
  return (
    <div className="card">
      <h3>{job.company}</h3>
      <p>Role: {job.role}</p>
      <p>Location: {job.location}</p>
      <p>Salary: {job.salary}</p>

      <button onClick={() => saveJob(job)}>
        Save Job
      </button>
    </div>
  );
}

export default JobCard;