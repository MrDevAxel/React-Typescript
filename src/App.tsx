import React from 'react';
import Greeting from './Greeting';
import Counter from './Counter';
import './styles.css';

const App: React.FC = () => {
  return (
    <div>
      <h1>Point de Contrôle React + TypeScript</h1>
      <Greeting name="Axel" />
      <Counter />
    </div>
  );
};

export default App;
