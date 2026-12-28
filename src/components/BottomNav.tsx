import React from 'react';
import { NavLink } from 'react-router-dom';
import { Compass, FileSearch, Users } from 'lucide-react';
import styles from './BottomNav.module.css';

export const BottomNav: React.FC = () => {
  return (
    <nav className={styles.navWrapper} aria-label="Primary navigation">
      <div className={styles.navBar}>
        <NavLink
          to="/today"
          className={({ isActive }) =>
            `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
          }
        >
          <Compass size={20} strokeWidth={2.1} />
          <span>Today</span>
        </NavLink>

        <NavLink
          to="/evidence"
          className={({ isActive }) =>
            `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
          }
        >
          <FileSearch size={20} strokeWidth={2.1} />
          <span>Evidence</span>
        </NavLink>

        <NavLink
          to="/crew"
          className={({ isActive }) =>
            `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
          }
        >
          <Users size={20} strokeWidth={2.1} />
          <span>Crew</span>
        </NavLink>
      </div>
    </nav>
  );
};
