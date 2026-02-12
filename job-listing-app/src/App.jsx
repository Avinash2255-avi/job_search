
import React, { useState } from 'react'
import jobsData from './data/jobs'
import JobCard from './components/JobCard'

function App() {
  const [searchTerm, setSearchTerm] = useState("")
  const [locationFilter, setLocationFilter] = useState("All")
  const [typeFilter, setTypeFilter] = useState("All")
  const [sortAlpha, setSortAlpha] = useState(false)

  let filteredJobs = jobsData.filter(job =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (locationFilter === "All" || job.location === locationFilter) &&
    (typeFilter === "All" || job.type === typeFilter)
  )

  if (sortAlpha) {
    filteredJobs = [...filteredJobs].sort((a, b) =>
      a.title.localeCompare(b.title)
    )
  }

  return (
    <div className="container">
      <h1>Job Board</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select onChange={(e) => setLocationFilter(e.target.value)}>
          <option value="All">All Locations</option>
          <option value="Remote">Remote</option>
          <option value="On-site">On-site</option>
        </select>

        <select onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="All">All Types</option>
          <option value="Internship">Internship</option>
          <option value="Full-time">Full-time</option>
        </select>

        <label>
          <input
            type="checkbox"
            onChange={() => setSortAlpha(!sortAlpha)}
          />
          Sort A-Z
        </label>
      </div>

      <div className="grid">
        {filteredJobs.length > 0 ? (
          filteredJobs.map(job => (
            <JobCard key={job.id} job={job} searchTerm={searchTerm} />
          ))
        ) : (
          <p>No jobs found.</p>
        )}
      </div>
    </div>
  )
}

export default App
