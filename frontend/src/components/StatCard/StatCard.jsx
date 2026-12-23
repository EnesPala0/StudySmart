import "./StatCard.css";

function StatCard({ title, value, description, icon }) {
    return (
        <div className="stat-card">

            <div className="stat-card-header">
                <span>{title}</span>

                <div className="stat-card-icon">
                    {icon}
                </div>
            </div>

            <h2>{value}</h2>

            <p>{description}</p>

        </div>
    );
}

export default StatCard;