import React, { Suspense, useState } from 'react'
import UseMemoConcept from '../concepts/useMemoConcept'
import useProducts from '../hooks/CustomHooks'
import './App.css'
import { lazy } from 'react'
const ReactMemoConcept = lazy(() => import("../concepts/ReactMemoConcept"))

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

  const handleClick = React.useCallback(() => {
    console.log("useCallback Clicked");
  }, [])


  return (
    <Suspense fallback={<div>Loading...</div>} >
      <>
        <section id="center">
          {/* useMemo is used to memoize a computed value. It caches the result of an expensive calculation and recomputes only when dependencies change.*/}
          <UseMemoConcept products={products} />

          {/*
         useCallback is used to memoize functions, so they are not recreated on every render. This is useful when passing functions to child components to avoid unnecessary re-renders.
         React.memo is used to memoize a component. It prevents re-rendering if the props have not changed.
          */}
          <ReactMemoConcept handleClick={handleClick} />

          <button
            type="button"
            className="counter"
            onClick={() => setCount((count) => count + 1)}
          >
            Count is {count}
          </button>

        </section>
      </>
    </Suspense>
  )
}

export default App
