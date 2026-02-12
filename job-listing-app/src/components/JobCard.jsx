
import React from 'react'

const highlightText = (text, keyword) => {
  if (!keyword) return text
  const regex = new RegExp(`(${keyword})`, 'gi')
  return text.split(regex).map((part, index) =>
    part.toLowerCase() === keyword.toLowerCase()
      ? <mark key={index}>{part}</mark>
      : part
  )
}

const JobCard = ({ job, searchTerm }) => {
  return (
    <div className="card">
      <h3>{highlightText(job.title, searchTerm)}</h3>
      <p>{job.company} • {job.location}</p>
      <span className="badge">{job.type}</span>
    </div>
  )
}

export default JobCard
