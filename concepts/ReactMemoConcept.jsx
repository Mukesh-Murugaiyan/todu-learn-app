
import React from "react"


const ReactMemoConcept = React.memo(({handleClick}) => {
    console.log("ReactMemoConcept")

    return (
        <button onClick={handleClick}>ReactMemoConcept</button>
    )
})

export default ReactMemoConcept;
