import { useState, useEffect, useMemo } from 'react'
import DonorCard from './components/DonorCard.jsx'
import FilterBar from './components/FilterBar.jsx'
import SearchBar from './components/SearchBar.jsx'

const BLOOD_GROUPS = ['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−']

function enrichUser(user, index) {
    return {
        id: user.id,
        name: user.name,
        city: user.address?.city || 'Unknown',
        phone: user.phone,
        email: user.email,
        bloodGroup: BLOOD_GROUPS[index % BLOOD_GROUPS.length],
        available: index % 3 !== 0,
    }
}

export default function App() {
    const [donors, setDonors] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [selectedBloodGroup, setSelectedBloodGroup] = useState('All')
    const [searchCity, setSearchCity] = useState('')
    const [sortByAvailability, setSortByAvailability] = useState(false)
    const [requestStatus, setRequestStatus] = useState({})

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((res) => {
                if (!res.ok) throw new Error('Failed to fetch donors')
                return res.json()
            })
            .then((users) => {
                const enriched = users.map((u, i) => enrichUser(u, i))
                setDonors(enriched)
                setLoading(false)
            })
            .catch((err) => {
                setError(err.message)
                setLoading(false)
            })
    }, [])

    const filteredDonors = useMemo(() => {
        let result = [...donors]

        if (selectedBloodGroup !== 'All') {
            result = result.filter((d) => d.bloodGroup === selectedBloodGroup)
        }

        if (searchCity.trim()) {
            result = result.filter((d) =>
                d.city.toLowerCase().includes(searchCity.trim().toLowerCase())
            )
        }

        if (sortByAvailability) {
            result.sort((a, b) => (b.available ? 1 : 0) - (a.available ? 1 : 0))
        }

        return result
    }, [donors, selectedBloodGroup, searchCity, sortByAvailability])

    const availableCount = useMemo(
        () => filteredDonors.filter((d) => d.available).length,
        [filteredDonors]
    )

    const handleRequest = (donorId) => {
        setRequestStatus((prev) => ({ ...prev, [donorId]: true }))
    }

    if (loading) {
        return (
            <div className="app-container">
                <div className="loading-wrapper">
                    <div className="spinner" />
                    <p className="loading-text">Finding donors near you…</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="app-container">
                <div className="error-wrapper">
                    <span className="error-icon">⚠️</span>
                    <p>{error}</p>
                </div>
            </div>
        )
    }

    return (
        <div className="app-container">
            <header className="app-header">
                <div className="header-glow" />
                <h1>
                    <span className="header-icon">🩸</span> Community Blood Donor Finder
                </h1>
                <p className="header-subtitle">
                    Find and request blood donors in your community — fast &amp; easy.
                </p>
            </header>

            <div className="controls-bar">
                <FilterBar
                    bloodGroups={BLOOD_GROUPS}
                    selected={selectedBloodGroup}
                    onChange={setSelectedBloodGroup}
                />
                <SearchBar value={searchCity} onChange={setSearchCity} />
                <button
                    className={`sort-btn ${sortByAvailability ? 'active' : ''}`}
                    onClick={() => setSortByAvailability((v) => !v)}
                    title="Sort by availability"
                >
                    {sortByAvailability ? '✅ Sorted by Availability' : '↕️ Sort by Availability'}
                </button>
            </div>

            <div className="stats-bar">
                <div className="stat-chip">
                    <span className="stat-number">{filteredDonors.length}</span> Donors
                    Found
                </div>
                <div className="stat-chip available">
                    <span className="stat-number">{availableCount}</span> Available Now
                </div>
            </div>

            {filteredDonors.length === 0 ? (
                <div className="empty-state">
                    <span className="empty-icon">🔍</span>
                    <h2>No donors found</h2>
                    <p>Try changing your blood group filter or city search.</p>
                </div>
            ) : (
                <div className="donor-grid">
                    {filteredDonors.map((donor) => (
                        <DonorCard
                            key={donor.id}
                            donor={donor}
                            requested={!!requestStatus[donor.id]}
                            onRequest={handleRequest}
                        />
                    ))}
                </div>
            )}

            <footer className="app-footer">
                <p>Community Blood Donor Finder &copy; 2026 — Saving lives, one donor at a time.</p>
            </footer>
        </div>
    )
}
