import React from 'react';
import BaseComponent from '../base/BaseComponent';

const ExtendedComponent = ({ children }) => {
  return (
    <BaseComponent>
      {({ internalState, handleStateChange }) => (
        <div>
          {children({ internalState, handleStateChange })}
        </div>
      )}
    </BaseComponent>
  );
};
export default ExtendedComponent;