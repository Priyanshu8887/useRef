
// import { useRef } from 'react'
// import './App.css'

// function App() { 

//   const inputRef = useRef()
  
//   function focusOnInput(){ 
//     inputRef.current.focus()
//   }

//   return 
//     <div>
//         <input ref={inputRef} type='text'></input>
//         <input type='text'></input>
//         <button onClick={focusOnInput}>Submit</button>
//     </div>
  
// }

// export default App
 
import './App.css'
import { useRef, useState } from 'react'
function App(){
   const [currentCount, setCurrentCount] = useState(1)  

   const timer = useRef()
   
   function startClock(){
       let value = setInterval(function(){
           setCurrentCount(c => c+1)
        }, 1000) 
        timer.current = value
   } 

   function stopClock(){
       clearInterval(timer.current)
   }
   return <div>
      {currentCount}
      <br />
      <button onClick={startClock}>start</button>
      <button onClick={stopClock}>stop</button>
   </div>

} 

export default App