import React, { useState } from 'react'
import UseMemoConcept from '../concepts/useMemoConcept'
import useProducts from '../hooks/CustomHooks'
import './App.css'

function App() {
  const [count, setCount] = useState(0)


  //after component mount or dom render its execute
  React.useEffect(() => {
    console.log("useEffect");

    //Implemented AbortController
    //declare AbortController
    let controler = new AbortController()
    fetch("https://dummyjson.com/products", {
      signal: controler.signal
    })
      .then(res => res.json())
      .then(data => {
        console.log(data)
      }).catch((error) => {
        console.log(error)
      })

    return () => {
      controler.abort()
    }

  }, [])







  // before component render or mount its execute
  React.useLayoutEffect(() => {
    console.log("useLayoutEffect");
  }, [])


  //Writing Custom Hooks and getting dummy products
  const products = useProducts();




  return (
    <>
      <section id="center">
        <UseMemoConcept products={products}/>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>

      </section>
    </>
  )
}

export default App
