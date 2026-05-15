import React from 'react';
import ExtendedComponent from './components/extended/ExtendedComponent';

const App = () => {
  return (
    <div>
      <h1>Aplicación de OOP en React</h1>
      <ExtendedComponent>
        {({ internalState, handleStateChange }) => (
          <div>
            <p>Estado interno: {internalState}</p>
            <button onClick={() => handleStateChange('Nuevo estado') }>Cambiar estado</button>
          </div>
        )}
      </ExtendedComponent>
    </div>
  );
};
export default App;