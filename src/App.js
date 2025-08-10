import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [counter, setCounter] = useState(0);
  const [numbers, setNumbers] = useState([]);
  const [sortOrder, setSortOrder] = useState('asc');

  useEffect(() => {
    const savedNumbers = localStorage.getItem('counterAppNumbers');
    if (savedNumbers) {
      setNumbers(JSON.parse(savedNumbers));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('counterAppNumbers', JSON.stringify(numbers));
  }, [numbers]);

  const incrementCounter = () => {
    setCounter(prev => prev + 1);
  };

  const decrementCounter = () => {
    setCounter(prev => Math.max(0, prev - 1));
  };

  const addToNumbers = () => {
    if (counter > 0) {
      setNumbers(prev => [...prev, counter]);
      setCounter(0);
    }
  };

  const toggleSort = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };

  const resetList = () => {
    setNumbers([]);
  };

  const getSortedNumbers = () => {
    if (sortOrder === 'asc') {
      return [...numbers].sort((a, b) => a - b);
    } else {
      return [...numbers].sort((a, b) => b - a);
    }
  };

  const sortedNumbers = getSortedNumbers();
  const maxNumber = numbers.length > 0 ? Math.max(...numbers) : null;
  const minNumber = numbers.length > 0 ? Math.min(...numbers) : null;

  return (
    <div className="App">
      <div className="container">
        <h1>Counter App</h1>
        
        <div className="counter-section">
          <h2>Counter</h2>
          <div className="counter-display">
            <span className="counter-value">{counter}</span>
          </div>
          <div className="counter-controls">
            <button 
              className="btn btn-decrement" 
              onClick={decrementCounter}
              disabled={counter === 0}
            >
              -
            </button>
            <button 
              className="btn btn-increment" 
              onClick={incrementCounter}
            >
              +
            </button>
          </div>
          <button 
            className="btn btn-add" 
            onClick={addToNumbers}
            disabled={counter === 0}
          >
            Add to List
          </button>
        </div>

        <div className="list-section">
          <div className="list-header">
            <h2>Numbers List</h2>
            <div className="list-controls">
              <button 
                className={`btn btn-sort ${sortOrder === 'asc' ? 'asc' : 'desc'}`}
                onClick={toggleSort}
                disabled={numbers.length === 0}
              >
                Sort {sortOrder === 'asc' ? '↑' : '↓'}
              </button>
              <button 
                className="btn btn-reset" 
                onClick={resetList}
                disabled={numbers.length === 0}
              >
                Reset List
              </button>
            </div>
          </div>
          
          {numbers.length === 0 ? (
            <p className="empty-list">No numbers added yet. Use the counter above to add some!</p>
          ) : (
            <div className="numbers-list">
              {sortedNumbers.map((number, index) => (
                <div 
                  key={index} 
                  className={`number-item ${
                    number === maxNumber ? 'highest' : 
                    number === minNumber ? 'lowest' : ''
                  }`}
                >
                  {number}
                  {number === maxNumber && <span className="badge highest-badge">Highest</span>}
                  {number === minNumber && <span className="badge lowest-badge">Lowest</span>}
                </div>
              ))}
            </div>
          )}
          
          {numbers.length > 0 && (
            <div className="list-stats">
              <p>Total numbers: {numbers.length}</p>
              <p>Highest: {maxNumber}</p>
              <p>Lowest: {minNumber}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App; 