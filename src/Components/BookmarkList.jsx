import React from "react";

function BookmarkList({ bookmarks }) {
  return (
    <div>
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

export default BookmarkList;