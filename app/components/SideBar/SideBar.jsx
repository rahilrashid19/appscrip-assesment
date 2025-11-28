import React, { useState } from "react";
import styles from "./Sidebar.module.css";

const filterSections = [
  {
    key: "idealFor",
    title: "IDEAL FOR",
    options: ["Men", "Women", "Baby & Kids"],
  },
  {
    key: "occasion",
    title: "OCCASION",
    options: ["Casual", "Festive", "Wedding"],
  },
  {
    key: "work",
    title: "WORK",
    options: ["Corporate", "Regular"],
  },
  {
    key: "fabric",
    title: "FABRIC",
    options: ["Cotton", "Silk", "Denim"],
  },
  {
    key: "segment",
    title: "SEGMENT",
    options: ["Luxury", "Premium", "Everyday"],
  },
  {
    key: "suitableFor",
    title: "SUITABLE FOR",
    options: ["All Weather", "Summer", "Winter"],
  },
  {
    key: "rawMaterials",
    title: "RAW MATERIALS",
    options: ["Handloom", "Natural Fibers"],
  },
  {
    key: "pattern",
    title: "PATTERN",
    options: ["Solid", "Printed", "Striped"],
  },
];

const initialOpenState = filterSections.reduce(
  (acc, section, index) => ({
    ...acc,
    [section.key]: index === 0,
  }),
  {}
);

const initialSelectedState = filterSections.reduce(
  (acc, section) => ({
    ...acc,
    [section.key]: [],
  }),
  {}
);

const SideBar = ({ showFilter, itemCount }) => {
  const [openSections, setOpenSections] = useState(initialOpenState);
  const [selectedFilters, setSelectedFilters] = useState(initialSelectedState);

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const toggleOption = (sectionKey, option) => {
    setSelectedFilters((prev) => {
      const current = prev[sectionKey] || [];
      const exists = current.includes(option);
      const updated = exists
        ? current.filter((value) => value !== option)
        : [...current, option];

      return {
        ...prev,
        [sectionKey]: updated,
      };
    });
  };

  const resetFilters = () => {
    setSelectedFilters(initialSelectedState);
  };

  if (!showFilter) return null;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.countRow}>
        <p className={styles.countText}>
          {itemCount.toLocaleString()} ITEMS
        </p>
        <button type="button" className={styles.resetBtn} onClick={resetFilters}>
          RESET
        </button>
      </div>

      <label className={styles.checkboxRow}>
        <input type="checkbox" />
        <span>CUSTOMIZABLE</span>
      </label>

      {filterSections.map(({ key, title, options }) => {
        const selected = selectedFilters[key];
        const displayValue =
          selected && selected.length > 0 ? selected.join(", ") : "All";

        return (
          <div key={key} className={styles.section}>
            <button
              className={styles.sectionToggle}
              onClick={() => toggleSection(key)}
              type="button"
            >
              <span className={styles.sectionTitle}>{title}</span>
              <span className={styles.sectionRight}>
                <span className={styles.sectionValue}>{displayValue}</span>
                <span className={styles.chevron} aria-hidden="true">
                  {openSections[key] ? "−" : "+"}
                </span>
              </span>
            </button>

            {openSections[key] && (
              <div className={styles.options}>
                <button
                  type="button"
                  className={styles.unselectBtn}
                  onClick={() => setSelectedFilters((prev) => ({ ...prev, [key]: [] }))}
                  disabled={!selected?.length}
                >
                  Unselect all
                </button>
                {options.map((option) => (
                  <label key={option} className={styles.optionRow}>
                    <input
                      type="checkbox"
                      checked={selected?.includes(option)}
                      onChange={() => toggleOption(key, option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </aside>
  );
};

export default SideBar;
