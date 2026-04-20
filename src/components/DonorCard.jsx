export default function DonorCard({ donor, requested, onRequest }) {
    return (
        <div className={`donor-card ${donor.available ? '' : 'unavailable'}`}>
            <div className="card-header">
                <span className={`blood-badge bg-${donor.bloodGroup.replace(/[+−]/g, '')}`}>
                    {donor.bloodGroup}
                </span>
                <span className={`avail-badge ${donor.available ? 'yes' : 'no'}`}>
                    {donor.available ? '🟢 Available' : '🔴 Unavailable'}
                </span>
            </div>

            <h3 className="donor-name">{donor.name}</h3>

            <div className="donor-info">
                <p><span className="info-label">📍 City</span>{donor.city}</p>
                <p><span className="info-label">📞 Phone</span>{donor.phone}</p>
                <p><span className="info-label">✉️ Email</span>{donor.email}</p>
            </div>

            <button
                className={`request-btn ${requested ? 'sent' : ''}`}
                disabled={requested || !donor.available}
                onClick={() => onRequest(donor.id)}
            >
                {requested ? 'Request Sent ✅' : donor.available ? '🤝 Request Help' : 'Unavailable'}
            </button>
        </div>
    )
}
