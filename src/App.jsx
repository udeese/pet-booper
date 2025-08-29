import React from 'react';
import PetCard from './components/PetCard';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.container}>
      <h1>Pet Booper</h1>
      {/* three pet components, different props  */}
      <div className={styles.cards}>
        <PetCard
        name='Bonkers'
        type='Cat'
        description='Enjoys chewing internet cables...'
        initialBoops={5}
        boopIncrement={2}
        image='/cat.jpg'
        />
        <PetCard
        name='Sunflower'
        type='Bird'
        description='Fastest flyer in the universe.'
        initialBoops={3}
        boopIncrement={1}
        image='/bird.jpg'
        />
        <PetCard
        name='Mufasa'
        type='Lion'
        description='The king of the jungle!'
        initialBoops={0}
        boopIncrement={7}
        image='/lion.jpg'
        />
      </div>
    </div>
  );
}
export default App;
