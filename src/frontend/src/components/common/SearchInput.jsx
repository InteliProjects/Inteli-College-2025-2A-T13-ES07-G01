import { useState, forwardRef } from "react";
import { Search, X } from "lucide-react";
import styles from "./SearchInput.module.css";

const SearchInput = forwardRef(({
  placeholder = "Pesquisar...",
  value = "",
  onChange,
  onSearch,
  onClear,
  className = "",
  disabled = false,
  size = "medium", // small, medium, large
  showClearButton = true,
  autoFocus = false,
}, ref) => {
  const [searchValue, setSearchValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setSearchValue(newValue);

    if (onChange) {
      onChange(newValue);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && onSearch) {
      onSearch(searchValue);
    }
  };

  const handleClear = () => {
    setSearchValue("");
    if (onChange) {
      onChange("");
    }
    if (onClear) {
      onClear();
    }
  };

  const handleSearchClick = () => {
    if (onSearch) {
      onSearch(searchValue);
    }
  };

  // Size classes
  const sizeClasses = {
    small: styles.searchInputSmall,
    medium: styles.searchInputMedium,
    large: styles.searchInputLarge,
  };

  return (
    <div
      className={`${styles.searchContainer} ${sizeClasses[size]} ${isFocused ? styles.searchFocused : ""} ${disabled ? styles.searchDisabled : ""} ${className}`}
    >
      {/* Search Icon */}
      <button
        className={styles.searchIconBtn}
        onClick={handleSearchClick}
        disabled={disabled}
        type="button"
      >
        <Search size={size === "small" ? 16 : size === "large" ? 22 : 18} />
      </button>

      {/* Input Field */}
      <input
        ref={ref}
        type="text"
        className={styles.searchInput}
        placeholder={placeholder}
        value={searchValue}
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        disabled={disabled}
        autoFocus={autoFocus}
        role="searchbox"
        aria-label={placeholder}
        aria-autocomplete="list"
        aria-expanded="false"
      />

      {/* Clear Button */}
      {showClearButton && searchValue && !disabled && (
        <button
          className={styles.searchClearBtn}
          onClick={handleClear}
          type="button"
          aria-label="Limpar pesquisa"
        >
          <X size={size === "small" ? 14 : size === "large" ? 20 : 16} />
        </button>
      )}
    </div>
  );
});

SearchInput.displayName = 'SearchInput';

export default SearchInput;
