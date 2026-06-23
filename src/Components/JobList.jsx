import React from "react";
import JobCard from "./JobCard";

function JobList({ jobs, saveJob }) {
  return (
    <div>
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          saveJob={saveJob}
        />
      ))}
    </div>
  );
}

export default JobList;