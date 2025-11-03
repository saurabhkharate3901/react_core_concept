import React, { useState } from 'react'
import PropTypes from 'prop-types';

function MyComponent({name,age,isStudent}) {

    const [status, setStatus] = useState('active');
    
  return (
    <div>
    <h1>{name}</h1>
    <p>Age: {age}</p>
    <p>Status: {status}</p>
    <p>Is Student: {isStudent ? 'Yes' : 'No'}</p>
  </div>
  )
}

MyComponent.propTypes = {
    name: PropTypes.string.isRequired,  // name must be a string and is required
    age: PropTypes.number.isRequired,   // age must be a number and is required
    isStudent: PropTypes.bool           // isStudent must be a boolean
};

// // Default props if not provided
// MyComponent.defaultProps = {
//     isStudent: false
//   };

export default MyComponent
