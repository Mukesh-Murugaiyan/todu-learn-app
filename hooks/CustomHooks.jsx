
import React from "react"

const useProducts = () => {
    const [products, setProducts] = React.useState([])


    React.useEffect(() => {

        fetch("https://dummyjson.com/products")
            .then((res) => {
                return res.json()
            })
            .then(((data) => {
                setProducts(data?.products || [])
            })).catch((error) => {
                console.log(error)
            })

    }, [])

    return products;

}

export default useProducts;
