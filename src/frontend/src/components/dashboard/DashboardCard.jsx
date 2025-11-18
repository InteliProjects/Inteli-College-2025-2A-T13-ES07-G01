import React from "react";
import styles from "./DashboardCard.module.css";

const DashboardCard = ({ title, children }) => {
  return (
    <div className={styles.dashboardCard}>
      {title && <h2 className={styles.dashboardTitle}>{title}</h2>}
      <div className={styles.dashboardContent}>{children}</div>
    </div>
  );
};

export default DashboardCard;
