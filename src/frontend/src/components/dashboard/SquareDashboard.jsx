import styles from "./SquareDashboard.module.css";

const SquareDashboard = ({ titulo, valor, icone }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardContent}>
        <div>
          <h3 className={styles.cardTitle}>{titulo}</h3>
          <p className={styles.cardValue}>{valor}</p>
        </div>
        <div className={styles.cardIcon}>{icone}</div>
      </div>
    </div>
  );
};

export default SquareDashboard;
