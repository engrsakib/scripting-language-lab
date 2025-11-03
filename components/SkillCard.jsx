"use client"

export default function SkillCard({ skill, onRemove }) {
  return (
    <div className="badge bg-info text-dark me-2 mb-2 p-2">
      {skill}
      {onRemove && (
        <button className="btn btn-sm btn-link text-dark ms-2 p-0" onClick={() => onRemove(skill)}>
          ✕
        </button>
      )}
    </div>
  )
}
