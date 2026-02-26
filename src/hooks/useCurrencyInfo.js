import React from 'react'
import { useEffect } from 'react'

function useCurrencyInfo(currency) {
    const [data , setData] = React.useState({})  
    useEffect(() => {
        if (!currency) return
        
        // Fetch exchange rates from exchangerate-api.com
        fetch(`https://api.exchangerate-api.com/v4/latest/${currency}`)
        .then(res => {
            if (!res.ok) throw new Error('API Error')
            return res.json()
        })
        .then(res => {
            if (res.rates) {
                setData(res.rates)
            }
        })
        .catch(err => {
            console.error('Error fetching exchange rates:', err)
            setData({})
        })
    }, [currency])
    
    return data
}

export default useCurrencyInfo
