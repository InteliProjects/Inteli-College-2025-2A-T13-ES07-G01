import React from "react";
import styles from "./NewsFeed.module.css";

const NewsFeed = ({
  title = "Feed de Novidades",
  items = [],
  maxItems = 5,
  onItemClick,
  emptyMessage = "Nenhuma novidade encontrada",
}) => {
  const defaultItems = [
    {
      title: "Expansão da rede de gás natural atinge 15 novos bairros",
      date: "15 Jan 2024",
    },
    {
      title: "Programa de eficiência energética beneficia 10 mil famílias",
      date: "12 Jan 2024",
    },
    {
      title: "Nova central de monitoramento 24h entra em operação",
      date: "10 Jan 2024",
    },
    {
      title: "Comgás lança aplicativo móvel para gestão de consumo",
      date: "8 Jan 2024",
    },
    {
      title: "Investimento em P&D alcança R$ 50 milhões em 2024",
      date: "5 Jan 2024",
    },
  ];

  const feedItems = items.length > 0 ? items : defaultItems;

  if (feedItems.length === 0) {
    return (
      <div className={styles.newsFeed}>
        <h3 className={styles.newsFeedTitle}>{title}</h3>
        <p className={styles.newsFeedEmpty}>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={styles.newsFeed}>
      <h3 className={styles.newsFeedTitle}>{title}</h3>
      <ul className={styles.newsFeedList}>
        {feedItems.slice(0, maxItems).map((item, i) => (
          <li
            key={i}
            className={styles.newsFeedItem}
            onClick={() => onItemClick?.(item, i)}
          >
            <span className={styles.newsFeedDot} />
            <div className={styles.newsFeedContent}>
              <p className={styles.newsFeedText}>{item.title}</p>
              <span className={styles.newsFeedDate}>{item.date}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NewsFeed;
