import React, { useState } from 'react';
import styles from './PetCard.module.css';

// displays pet info, allows booping (increment a counter)
// boop strength with boopIncrement
function PetCard({ name, type, description, initialBoops, image, boopIncrement = 1 }) {
    // useState tracks how many times a pet is booped
    const [boops, setBoops] = useState(initialBoops);

    // increases boop count
    const handleBoop = () => {
        setBoops(prev => prev + boopIncrement);
    };

    return (
        <div className={styles.card}>
            <img src={image} alt={name} className={styles.image} />
            <h2>{name}</h2>
            <p><strong>Type:</strong> {type}</p>
            <p>{description}</p>
            <p><strong>Boops:</strong> {boops}</p>
            {boops >= 15 && (
                <p className={styles.boopedMessage}>
                    This pet has been super booped!
                </p>
            )}
            <button onClick={handleBoop}>Boop!</button>
        </div>
    );
}

export default PetCard;