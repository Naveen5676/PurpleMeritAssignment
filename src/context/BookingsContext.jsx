import { useState } from 'react'
import { BookingsContext } from './useBookings'
import {
  DEFAULT_AVAILABILITY,
  INITIAL_PAST_CALLS,
  INITIAL_REQUESTS,
  INITIAL_TIME_OFF,
  INITIAL_UPCOMING,
} from './bookingsDefaults'

/**
 * UI-only Bookings state provider shared across Intro (C0), Calls (C1), and Availability (C5).
 * Manages client-side preview lists, bottom toasts (C32/C40b), and live call notification state (C51).
 */
export function BookingsProvider({ children }) {
  const [pendingRequests, setPendingRequests] = useState(INITIAL_REQUESTS)
  const [upcomingCalls, setUpcomingCalls] = useState(INITIAL_UPCOMING)
  const [pastCalls] = useState(INITIAL_PAST_CALLS)
  const [availability, setAvailability] = useState(DEFAULT_AVAILABILITY)
  const [timeOffList, setTimeOffList] = useState(INITIAL_TIME_OFF)

  // Bottom toast banner (C32 Undo toast / C40b Changes saved toast)
  const [toast, setToast] = useState(null)
  // Last declined or accepted item so Undo works in UI
  const [lastUndoItem, setLastUndoItem] = useState(null)
  // Setup checklist completion progress for C0 intro
  const [hoursConfigured, setHoursConfigured] = useState(false)

  const showToast = (message, undoPayload = null) => {
    setLastUndoItem(undoPayload)
    setToast({ message, canUndo: Boolean(undoPayload) })
  }

  const dismissToast = () => {
    setToast(null)
  }

  /** Moves a pending fan request into Upcoming Calls (UI-only) */
  const acceptRequest = (requestId) => {
    const target = pendingRequests.find((r) => r.id === requestId)
    if (!target) return

    setPendingRequests((prev) => prev.filter((r) => r.id !== requestId))
    const newUpcoming = {
      id: `up-${target.id}`,
      dayLabel: target.when.slice(0, 3).toUpperCase(),
      dateNum: target.when.match(/\d+/)?.[0] || '8',
      name: target.name,
      initial: target.initial,
      handle: target.handle,
      callType: target.callType,
      duration: target.duration,
      timeRange: target.when.split('·')[1]?.trim() || '4:00 – 4:30 PM',
      price: target.price,
      startsIn: '',
      whenFull: target.whenFull,
      message: target.message,
    }
    setUpcomingCalls((prev) => [...prev, newUpcoming])
    showToast(`Request accepted · ${target.name} added to Upcoming`, {
      type: 'accept',
      request: target,
      upcomingId: newUpcoming.id,
    })
  }

  /** Declines a pending fan request and triggers C32 refund toast with Undo */
  const declineRequest = (requestId) => {
    const target = pendingRequests.find((r) => r.id === requestId)
    if (!target) return

    setPendingRequests((prev) => prev.filter((r) => r.id !== requestId))
    const firstName = target.name.split(' ')[0]
    showToast(`Request declined · ${firstName} is refunded ${target.price}`, {
      type: 'decline',
      request: target,
    })
  }

  /** Restores the last declined/accepted request when clicking Undo in C32 toast */
  const undoLastAction = () => {
    if (!lastUndoItem) return
    if (lastUndoItem.type === 'decline') {
      setPendingRequests((prev) => [lastUndoItem.request, ...prev])
    } else if (lastUndoItem.type === 'accept') {
      setPendingRequests((prev) => [lastUndoItem.request, ...prev])
      setUpcomingCalls((prev) =>
        prev.filter((c) => c.id !== lastUndoItem.upcomingId),
      )
    }
    setLastUndoItem(null)
    setToast(null)
  }

  /** Cancels an upcoming call from C49 More menu */
  const cancelUpcomingCall = (callId) => {
    const target = upcomingCalls.find((c) => c.id === callId)
    if (!target) return
    setUpcomingCalls((prev) => prev.filter((c) => c.id !== callId))
    showToast(`Call with ${target.name} cancelled · ${target.price} refunded`)
  }

  /** Saves Weekly Hours + Rules and shows C40b toast */
  const saveAvailability = (values) => {
    setAvailability(values)
    setHoursConfigured(true)
    showToast('Changes saved · Your booking page is updated')
  }

  /** Adds a new time off entry from C27 modal */
  const addTimeOff = ({ startDay, endDay, note }) => {
    const rangeLabel = startDay === endDay ? `${startDay}` : `${startDay}–${endDay}`
    const newEntry = {
      id: `off-${Date.now()}`,
      month: 'OCT',
      rangeLabel,
      startDay,
      endDay,
      note: note?.trim() || 'Time off',
      subtitle: 'Unavailable all day',
    }
    setTimeOffList((prev) => [...prev, newEntry])
    showToast(`Time off added · Oct ${rangeLabel}`)
  }

  const removeTimeOff = (id) => {
    setTimeOffList((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <BookingsContext.Provider
      value={{
        pendingRequests,
        upcomingCalls,
        pastCalls,
        availability,
        timeOffList,
        hoursConfigured,
        toast,
        showToast,
        dismissToast,
        acceptRequest,
        declineRequest,
        undoLastAction,
        cancelUpcomingCall,
        saveAvailability,
        addTimeOff,
        removeTimeOff,
      }}
    >
      {children}
    </BookingsContext.Provider>
  )
}
