export default function SearchBar({ value, onChange }) {
    return (
        <div className="search-bar">
            <label htmlFor="city-search" className="search-label">
                🔍 Search City
            </label>
            <input
                id="city-search"
                type="text"
                placeholder="Type a city name…"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="search-input"
            />
        </div>
    )
}
