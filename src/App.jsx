import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React, { Component } from 'react';


class App extends Component {
  constructor(props) {
    super(props);
    
    // Initialize state
    this.state = {
      person: {
        fullName: "John Doe",
        bio: "I'm a passionate software developer with 5 years of experience in React and Node.js. I love creating beautiful, functional applications.",
        imgSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
        profession: "Senior Software Developer"
      },
      shows: false,
      mountTime: new Date(),
      timeSinceMount: 0
    };
  }

  // Toggle show state
  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  };

  // Lifecycle method - componentDidMount
  componentDidMount() {
    // Set up interval to update time since mount
    this.intervalId = setInterval(() => {
      const currentTime = new Date();
      const timeDiff = Math.floor((currentTime - this.state.mountTime) / 1000); // in seconds
      
      this.setState({
        timeSinceMount: timeDiff
      });
    }, 1000);
  }

  // Lifecycle method - componentWillUnmount
  componentWillUnmount() {
    // Clean up the interval when component unmounts
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>Person Profile App</h1>
          
          <button onClick={this.toggleShow} className="toggle-btn">
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>
          
          {/* Time since mount display */}
          <div className="time-counter">
            <p>Time since component mounted: <strong>{timeSinceMount}</strong> seconds</p>
          </div>
          
          {/* Profile section - only shown when shows is true */}
          {shows && (
            <div className="profile-card">
              <div className="profile-image">
                <img 
                  src={person.imgSrc} 
                  alt={person.fullName}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/200x200/cccccc/666666?text=Profile+Image";
                  }}
                />
              </div>
              
              <div className="profile-info">
                <h2>{person.fullName}</h2>
                <h3>{person.profession}</h3>
                <p className="bio">{person.bio}</p>
                
                <div className="profile-details">
                  <div className="detail">
                    <span className="label">Profession:</span>
                    <span className="value">{person.profession}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Status:</span>
                    <span className="value">Active</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Instruction text when profile is hidden */}
          {!shows && (
            <div className="instruction">
              <p>Click the button above to show the person's profile</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
