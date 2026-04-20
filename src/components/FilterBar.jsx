export default function FilterBar({ bloodGroups, selected, onChange }) {
    return (
        <div className="filter-bar">
            <label htmlFor="blood-group-select" className="filter-label">
                🩸 Blood Group
            </label>
            <select
                id="blood-group-select"
                value={selected}
                onChange={(e) => onChange(e.target.value)}
                className="filter-select"
            >
                <option value="All">All Groups</option>
                {bloodGroups.map((bg) => (
                    <option key={bg} value={bg}>
                        {bg}
                    </option>
                ))}
            </select>
        </div>
    )
}
