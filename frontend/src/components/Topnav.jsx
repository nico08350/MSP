import styles from '../styles/Topnav.module.css';

export default function TopNav({ onMonthChange, onYearChange, onLangChange }) {
  return (
    <div className={styles.topnav}>
      <div className={styles.selectors}>
        <select onChange={onMonthChange}>
          <option value="12">Décembre</option>
          <option value="11">Novembre</option>
          {/* autres mois */}
        </select>

        <select onChange={onYearChange}>
          <option value="2025">2025</option>
          <option value="2024">2024</option>
          {/* autres années */}
        </select>

        <select onChange={onLangChange}>
          <option value="fr">Français </option>
          <option value="en">English </option>
        </select>
      </div>

      <div className={styles.actions}>
        <button>Importer</button>
        <button>Exporter</button>
      </div>
    </div>
  );
}
