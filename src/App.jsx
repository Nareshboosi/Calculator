import React, { Component } from 'react'
import Caluculator from './components/Caluculator'
import './App.css'

export class App extends Component {
  render() {
    return (
       <div className="app-container">
        <div className="calculator-card">
          <Caluculator/>
        </div>
      </div>
    )
  }
}

export default App
