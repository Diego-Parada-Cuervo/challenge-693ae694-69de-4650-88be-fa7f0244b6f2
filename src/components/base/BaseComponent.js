import React from 'react';

const BaseComponent = ({ children }) => {
  const [internalState, setInternalState] = React.useState('');
  const handleStateChange = (newState) => {
    setInternalState(newState);
  };
  return (
    <div>
      {children({ internalState, handleStateChange })}
    </div>
  );
};
export default BaseComponent;