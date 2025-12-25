import React from 'react';
import styles from './Header.module.css'

const Header = () => {
    return (
        <div className={styles.header}>
            <p className={styles.logo}>This is Header.</p>
            <button className={styles.btn}>Login in</button>
        </div>
    )
}

export default Header