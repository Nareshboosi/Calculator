import { Component } from "react";
import './index.css'
class Caluculator extends Component{
    state={
        res:""
    }

    handle=(event)=>{
        this.setState({res:this.state.res+event.target.textContent})
        // console.log(event.target.textContent)
        
    }

    render(){
        // destructuring
        const{res}=this.state
        return(
            <div className="calculator-wrapper">
                <div className="calculator-display">

                    {res}
                </div>

                <div className="calculator-row">
                    <button className="calculator-btn btn-danger" onClick={()=>this.setState({res:""})}>AC</button>
                    <button  className="calculator-btn btn-warning" onClick={()=>this.setState({res:res.slice(0,res.length-1)})}>DEL</button>
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>%</button>
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>/</button>
                </div>
                <div className="calculator-row">
                     <button className="calculator-btn" onClick={(event)=>this.handle(event)}>7</button>
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>8</button>
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>9</button>
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>*</button>
                </div>
                <div className="calculator-row">

                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>4</button>
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>5</button>
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>6</button>
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>-</button>
                </div>
                <div className="calculator-row">
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>1</button>
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>2</button>
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>3</button>
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>+</button>
                </div>
                <div className="calculator-row">
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>0</button>
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>00</button>
                    <button className="calculator-btn" onClick={(event)=>this.handle(event)}>.</button>
                    <button className="calculator-btn btn-equal" onClick={()=>this.setState({res:eval(res)})}>=</button>
                </div>


            </div>

        )
    }
}
export default Caluculator