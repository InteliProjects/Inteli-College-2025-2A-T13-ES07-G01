import { useState, useRef, useEffect, forwardRef } from "react";
import { Filter, ChevronDown, X, Check } from "lucide-react";
import styles from "./FilterButton.module.css";

const FilterButton = forwardRef(({
  label = "Filtros",
  filters = [],
  selectedFilters = {},
  onFiltersChange,
  showCount = true,
  size = "medium", // small, medium, large
  variant = "default", // default, outline, ghost
  disabled = false,
  className = "",
  icon: CustomIcon = Filter,
  clearable = true,
  multiSelect = true,
  maxHeight = "700px",
}, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempFilters, setTempFilters] = useState(selectedFilters);
  // Sempre sincroniza tempFilters com selectedFilters externo
  useEffect(() => {
    setTempFilters(selectedFilters);
  }, [selectedFilters]);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  // Fecha o dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Conta quantos filtros estão ativos
  const activeFiltersCount = Object.values(selectedFilters || {}).reduce(
    (count, filterValues) => {
      if (Array.isArray(filterValues)) {
        return count + filterValues.length;
      }
      return filterValues ? count + 1 : count;
    },
    0
  );

  // Classes de tamanho
  const sizeClasses = {
    small: styles.filterBtnSmall,
    medium: styles.filterBtnMedium,
    large: styles.filterBtnLarge,
  };

  // Classes de variante
  const variantClasses = {
    default: "filter-btn-default",
    outline: styles.filterBtnOutline,
    ghost: styles.filterBtnGhost,
  };

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
      setTempFilters(selectedFilters);
    }
  };

  const handleFilterChange = (filterKey, value, isChecked) => {
    if (!multiSelect) {
      // Modo single select
      const newTempFilters = {
        ...tempFilters,
        [filterKey]: isChecked ? value : null,
      };
      setTempFilters(newTempFilters);
      if (onFiltersChange) {
        onFiltersChange(newTempFilters);
      }
      setIsOpen(false); // Fecha dropdown após selecionar
      return;
    }

    // Modo multi select
    const currentValues = tempFilters[filterKey] || [];
    let newValues;

    if (isChecked) {
      newValues = Array.isArray(currentValues)
        ? [...currentValues, value]
        : [value];
    } else {
      newValues = Array.isArray(currentValues)
        ? currentValues.filter((v) => v !== value)
        : [];
    }

    const updatedFilters = {
      ...tempFilters,
      [filterKey]: newValues,
    };
    setTempFilters(updatedFilters);
    // Aplica imediatamente ao clicar no checkbox
    if (onFiltersChange) {
      onFiltersChange(updatedFilters);
    }
  };

  const handleApplyFilters = () => {
    if (onFiltersChange) {
      onFiltersChange(tempFilters);
    }
    setIsOpen(false);
  };

  const handleClearAll = () => {
    const clearedFilters = {};
    filters.forEach((filter) => {
      clearedFilters[filter.key] = multiSelect ? [] : null;
    });

    setTempFilters(clearedFilters);
    if (onFiltersChange) {
      onFiltersChange(clearedFilters);
    }
  };

  const isFilterSelected = (filterKey, value) => {
    const currentValues = tempFilters[filterKey];

    if (!multiSelect) {
      return currentValues === value;
    }

    return Array.isArray(currentValues)
      ? currentValues.includes(value)
      : currentValues === value;
  };

  return (
    <div className={`${styles.filterContainer} ${className}`}>
      {/* Botão Principal */}
      <button
        ref={ref || buttonRef}
        className={`${styles.filterButton} ${sizeClasses[size]} ${variantClasses[variant]} ${isOpen ? styles.filterButtonActive : ""} ${disabled ? styles.filterButtonDisabled : ""}`}
        onClick={handleToggle}
        disabled={disabled}
      >
        <CustomIcon size={size === "small" ? 16 : size === "large" ? 22 : 18} />

        <span className={styles.filterLabel}>
          {label}
          {showCount && activeFiltersCount > 0 && (
            <span className={styles.filterCount}>({activeFiltersCount})</span>
          )}
        </span>

        <ChevronDown
          size={size === "small" ? 14 : 16}
          className={`${styles.filterChevron} ${isOpen ? styles.filterChevronOpen : ""}`}
        />
      </button>

      {/* Dropdown de Filtros */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className={styles.filterDropdown}
          style={{ maxHeight }}
        >
          {/* Header do Dropdown */}
          <div className={styles.filterDropdownHeader}>
            <span className={styles.filterDropdownTitle}>Filtros</span>
            {clearable && activeFiltersCount > 0 && (
              <button className={styles.filterClearBtn} onClick={handleClearAll}>
                <X size={14} />
                Limpar
              </button>
            )}
          </div>

          {/* Lista de Filtros */}
          <div className={styles.filterDropdownContent}>
            {filters.map((filter) => (
              <div key={filter.key} className={styles.filterGroup}>
                <div className={styles.filterGroupTitle}>{filter.label}</div>

                <div className={styles.filterOptions}>
                  {filter.options.map((option) => {
                    const isSelected = isFilterSelected(
                      filter.key,
                      option.value
                    );

                    return (
                      <label
                        key={option.value}
                        className={`${styles.filterOption} ${isSelected ? styles.filterOptionSelected : ""}`}
                      >
                        <input
                          type={multiSelect ? "checkbox" : "radio"}
                          name={`filter-${filter.key}`}
                          checked={isSelected}
                          onChange={(e) =>
                            handleFilterChange(
                              filter.key,
                              option.value,
                              e.target.checked
                            )
                          }
                          className={styles.filterInput}
                        />

                        <div className={styles.filterCheckbox}>
                          {isSelected && <Check size={12} />}
                        </div>

                        <span className={styles.filterOptionLabel}>
                          {option.label}
                        </span>

                        {option.count && (
                          <span className={styles.filterOptionCount}>
                            ({option.count})
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Footer com botões de ação */}
          {/* Remove footer de aplicar/cancelar para multiSelect, pois agora aplica instantaneamente */}
        </div>
      )}
    </div>
  );
});

FilterButton.displayName = 'FilterButton';

export default FilterButton;
