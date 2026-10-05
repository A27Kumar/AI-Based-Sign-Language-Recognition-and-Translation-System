import {
  Users,
  ScanLine,
  MessageSquareText,
  Target,
  TrendingUp,
} from "lucide-react";

import "./AdminStatCard.css";

const iconMap = {
  users: Users,
  recognition: ScanLine,
  feedback: MessageSquareText,
  accuracy: Target,
};

const AdminStatCard = ({
  title,
  value,
  type,
  subtitle,
  trend,
}) => {
  const Icon = iconMap[type] || TrendingUp;

  return (
    <div className="admin-stat-card">

      {/* ================= TOP ================= */}

      <div className="admin-stat-top">

        <div className="admin-stat-icon">
          <Icon size={19} />
        </div>

        {trend && (
          <div className="admin-stat-trend">
            <TrendingUp size={13} />
            <span>{trend}</span>
          </div>
        )}

      </div>


      {/* ================= VALUE ================= */}

      <div className="admin-stat-content">

        <p className="admin-stat-title">
          {title}
        </p>

        <h2 className="admin-stat-value">
          {value}
        </h2>

        <span className="admin-stat-subtitle">
          {subtitle}
        </span>

      </div>

    </div>
  );
};

export default AdminStatCard;