import React, { useState } from "react";
import styles from "./NewsCard.module.css";

const NewsCard = ({ image, title, description, date, onClick }) => {
  const [imageError, setImageError] = useState(false);

  // Imagem de fallback SVG
  const fallbackImage = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
    <svg width="300" height="200" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="200" fill="#f8f9fa"/>
      <text x="150" y="90" font-family="Arial, sans-serif" font-size="14" 
            text-anchor="middle" dominant-baseline="middle" fill="#6c757d">
        📰
      </text>
      <text x="150" y="110" font-family="Arial, sans-serif" font-size="12" 
            text-anchor="middle" dominant-baseline="middle" fill="#6c757d">
        Notícia Comgás
      </text>
    </svg>
  `)}`;

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className={styles.newsCard} onClick={onClick}>
      <img 
        src={imageError ? fallbackImage : (image === '' ? null : image)} 
        alt={title} 
        className={styles.newsImage} 
        onError={handleImageError}
      />
      <div className={styles.newsContent}>
        <h3 className={styles.newsTitle}>{title}</h3>
        <p className={styles.newsDescription}>{description}</p>
      </div>
      <div className={styles.newsDate}>
        <span>{date}</span>
        <span className={styles.newsArrow}>›</span>
      </div>
    </div>
  );
};

export default NewsCard;
