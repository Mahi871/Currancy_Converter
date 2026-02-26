
import React from 'react'

import { useEffect } from 'react'

function UseCurrencyInfo(currency) {
    const [data , setData] = React.useState({})  
    useEffect(() => {
        // i have currcy convertion api key of free plan but it is not working so i am using this api for now
        fetch(`https://api.exchangerate-api.com/v4/latest/${currency}`)
        .then(res => res.json())
        .then(res => setData(res.rates))
        console.log(data)
    }, [currency])
    console.log(data)
    return data
}

export default UseCurrencyInfo
