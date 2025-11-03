import React from 'react'
import Debounce from './Debounce';

function Demo() {

    const handleChange = e => {
        console.log('api call...')
      }
    
      return (
        <div className="App">
          <header className="App-header">
            <p> Search  </p>
            <input type='text' onChange={Debounce(handleChange,500)} />
          </header>
        </div>
      );
    }

export default Demo
