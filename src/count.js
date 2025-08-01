import { useState } from 'react';

import ReactDOM from 'react-dom/client';
function Counter(){
    const[count,setcount]=useState(0);
    const CounterApp=()=>{
        setcount(count+1);
    }
    return(
        <div>
            <h1>Hello {count}</h1>
            <button onClick={CounterApp}>Add</button>
        </div>
    );
}
export default Counter