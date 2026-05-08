import { memo } from "react";

const SkeletonCard = memo(function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton" style={{ height: 210 }} />
      <div style={{ padding: "22px" }}>
        <div className="skeleton" style={{ height: 18, width: "40%", marginBottom: 10 }} />
        <div className="skeleton" style={{ height: 22, width: "85%", marginBottom: 6 }} />
        <div className="skeleton" style={{ height: 22, width: "60%", marginBottom: 20 }} />
        <div style={{ display: "flex", gap: 10 }}>
          <div className="skeleton" style={{ height: 38, flex: 1, borderRadius: 10 }} />
          <div className="skeleton" style={{ height: 38, flex: 1, borderRadius: 10 }} />
        </div>
      </div>
    </div>
  );
});

export default SkeletonCard;