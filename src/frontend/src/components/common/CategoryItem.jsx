import React from "react";
import styles from "./CategoryItem.module.css";

const CategoryItem = ({ icon, label, count }) => {
  return (
    <div className={styles.categoryItem}>
      <div className={styles.categoryContent}>
        <span className={styles.categoryIcon}>{icon}</span>
        <span className={styles.categoryLabel}>{label}</span>
      </div>
      <span className={styles.categoryBadge}>{count}</span>
    </div>
  );
};

export default CategoryItem;
