import React from 'react';
import SearchInput from '../common/SearchInput';
import styles from './UploadHeader.module.css';
import filterIcon from '../../assets/filtro.png';

/**
 * UploadHeader - Cabeçalho da página de upload
 * 
 * @param {string} title - Título da página
 * @param {function} onSignOut - Callback para logout
 * @param {string} searchValue - Valor da busca
 * @param {function} onSearchChange - Callback para mudança na busca
 * @param {function} onFilterClick - Callback para clique no filtro
 * @param {string} className - Classes CSS adicionais
 * 
 * @example
 * <UploadHeader 
 *   title="Upload" 
 *   onSignOut={() => navigate('/login')}
 *   searchValue={search}
 *   onSearchChange={setSearch}
 *   onFilterClick={() => setShowFilters(true)}
 * />
 */
const UploadHeader = ({ 
  title = "Upload", 
  onSignOut, 
  searchValue = "", 
  onSearchChange, 
  onFilterClick,
  className = "" 
}) => {
  return (
    <header className={`${styles.header} ${className}`}>
      <div className={styles.headerTop}>
        <h1 className={styles.title}>{title}</h1>
        <button className={styles.signOut} onClick={onSignOut}>
          Sair
        </button>
      </div>
      <div className={styles.headerDivider} />
      <div className={styles.headerActions}>
        <SearchInput
          placeholder="Pesquisar..."
          value={searchValue}
          onChange={onSearchChange}
          size="medium"
          className={styles.searchInput}
        />
        <button 
          className={styles.filterBtn} 
          title="Filtros" 
          aria-label="Filtros"
          onClick={onFilterClick}
        >
          <img src={filterIcon} alt="Filtros" className={styles.filterIcon} />
          Filtros
        </button>
      </div>
    </header>
  );
};

export default UploadHeader;
