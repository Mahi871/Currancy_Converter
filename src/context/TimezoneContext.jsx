import React, { createContext, useContext, useState } from 'react'

const TimezoneContext = createContext()

export const TimezoneProvider = ({ children }) => {
  const [timezone, setTimezone] = useState('UTC')
  const [timeInterval, setTimeInterval] = useState('1h') // 1s, 1m, 1h, 1d

  const timezones = [
    'UTC',
    'EST',
    'CST',
    'MST',
    'PST',
    'IST',
    'CET',
    'JST',
    'AEST',
    'SGT',
  ]

  const timeIntervals = [
    { label: '1 Second', value: '1s' },
    { label: '1 Minute', value: '1m' },
    { label: '1 Hour', value: '1h' },
    { label: '1 Day', value: '1d' },
  ]

  const getLocalTime = (date) => {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: getTimezoneString(timezone),
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
    return formatter.format(date)
  }

  const getTimezoneString = (tz) => {
    const timezoneMap = {
      UTC: 'UTC',
      EST: 'America/New_York',
      CST: 'America/Chicago',
      MST: 'America/Denver',
      PST: 'America/Los_Angeles',
      IST: 'Asia/Kolkata',
      CET: 'Europe/Paris',
      JST: 'Asia/Tokyo',
      AEST: 'Australia/Sydney',
      SGT: 'Asia/Singapore',
    }
    return timezoneMap[tz] || 'UTC'
  }

  return (
    <TimezoneContext.Provider
      value={{
        timezone,
        setTimezone,
        timeInterval,
        setTimeInterval,
        timezones,
        timeIntervals,
        getLocalTime,
        getTimezoneString,
      }}
    >
      {children}
    </TimezoneContext.Provider>
  )
}

export const useTimezone = () => {
  const context = useContext(TimezoneContext)
  if (!context) {
    throw new Error('useTimezone must be used within TimezoneProvider')
  }
  return context
}
