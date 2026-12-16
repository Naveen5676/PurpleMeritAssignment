/** Default pending fan requests matching Figma C1 — Calls: Landing (Fans) */
export const INITIAL_REQUESTS = [
  {
    id: 'req-priya',
    name: 'Priya Sharma',
    initial: 'P',
    handle: '@priya.wellness',
    badge: 'First-time booking',
    memberSince: 'Fan since Aug 2026',
    callType: 'Video',
    duration: '30 min',
    price: '₹1,500',
    respondIn: 'Respond in 22h',
    when: 'Thu, Oct 8 · 4:00 – 4:30 PM',
    whenFull: 'Thu, Oct 8 · 4:00 – 4:30 PM IST',
    conflictNote: '1 other request for this time · the first you accept books the slot',
    paymentNote:
      'Held safely until you accept. Refunded to Priya automatically if you decline or don’t respond.',
    message:
      '“Excited to chat about my wellness routine and how you structure your morning habits!”',
  },
  {
    id: 'req-rohan',
    name: 'Rohan Mehta',
    initial: 'R',
    handle: '@rohan.lifts',
    badge: 'Booked 2 calls before',
    memberSince: 'Fan since Mar 2026',
    callType: 'Voice',
    duration: '15 min',
    price: '₹800',
    respondIn: 'Respond in 40h',
    when: 'Fri, Oct 9 · 11:00 – 11:15 AM',
    whenFull: 'Fri, Oct 9 · 11:00 – 11:15 AM IST',
    conflictNote: '',
    paymentNote:
      'Held safely until you accept. Refunded to Rohan automatically if you decline.',
    message:
      '“Quick fitness Q&A, following up on your mobility video from last week.”',
  },
]

/** Default upcoming confirmed calls matching Figma C1 */
export const INITIAL_UPCOMING = [
  {
    id: 'up-kabir',
    dayLabel: 'TODAY',
    dateNum: '5',
    name: 'Kabir Singh',
    initial: 'K',
    handle: '@kabir.s',
    callType: 'Video',
    duration: '30 min',
    timeRange: '4:00 – 4:30 PM',
    price: '₹1,500',
    startsIn: 'Starts in 2h 15m',
    whenFull: 'Today · 4:00 – 4:30 PM IST',
    message: '“Looking forward to reviewing my content calendar with you!”',
  },
  {
    id: 'up-ananya',
    dayLabel: 'WED',
    dateNum: '7',
    name: 'Ananya Rao',
    initial: 'A',
    handle: '@ananya.rao',
    callType: 'Voice',
    duration: '15 min',
    timeRange: '6:00 – 6:15 PM',
    price: '₹800',
    startsIn: '',
    whenFull: 'Wed, Oct 7 · 6:00 – 6:15 PM IST',
    message: '“Want to ask about balancing full-time work and creating.”',
  },
  {
    id: 'up-meera',
    dayLabel: 'SAT',
    dateNum: '10',
    name: 'Meera Iyer',
    initial: 'M',
    handle: '@meera.iyer',
    callType: 'Video',
    duration: '30 min',
    timeRange: '12:00 – 12:30 PM',
    price: '₹1,500',
    startsIn: '',
    whenFull: 'Sat, Oct 10 · 12:00 – 12:30 PM IST',
    message: '“Excited to discuss brand pitch decks!”',
  },
]

/** Sample completed past calls for the "Past calls >" toggle view */
export const INITIAL_PAST_CALLS = [
  {
    id: 'past-aarav',
    dayLabel: 'TUE',
    dateNum: '29',
    name: 'Aarav Patel',
    initial: 'A',
    callType: 'Video',
    duration: '30 min',
    timeRange: '5:00 – 5:30 PM',
    price: '₹1,500',
    status: 'Completed',
  },
  {
    id: 'past-sneha',
    dayLabel: 'SUN',
    dateNum: '27',
    name: 'Sneha Verma',
    initial: 'S',
    callType: 'Voice',
    duration: '15 min',
    timeRange: '11:30 – 11:45 AM',
    price: '₹800',
    status: 'Completed',
  },
]

/** Default weekly availability schedule matching Figma C5 */
export const DEFAULT_AVAILABILITY = {
  timezone: 'Asia/Kolkata (IST)',
  days: [
    {
      day: 'Monday',
      enabled: true,
      blocks: [
        { id: 'mon-1', start: '10:00 AM', end: '1:00 PM' },
        { id: 'mon-2', start: '3:00 PM', end: '6:00 PM' },
      ],
    },
    {
      day: 'Tuesday',
      enabled: true,
      blocks: [
        { id: 'tue-1', start: '10:00 AM', end: '1:00 PM' },
        { id: 'tue-2', start: '2:00 PM', end: '6:00 PM' },
      ],
    },
    {
      day: 'Wednesday',
      enabled: true,
      blocks: [{ id: 'wed-1', start: '10:00 AM', end: '6:00 PM' }],
    },
    {
      day: 'Thursday',
      enabled: true,
      blocks: [
        { id: 'thu-1', start: '11:00 AM', end: '1:00 PM' },
        { id: 'thu-2', start: '2:00 PM', end: '6:00 PM' },
      ],
    },
    {
      day: 'Friday',
      enabled: true,
      blocks: [{ id: 'fri-1', start: '10:00 AM', end: '4:00 PM' }],
    },
    {
      day: 'Saturday',
      enabled: true,
      blocks: [{ id: 'sat-1', start: '11:00 AM', end: '2:00 PM' }],
    },
    {
      day: 'Sunday',
      enabled: false,
      blocks: [],
    },
  ],
  rules: {
    buffer: '15 min',
    notice: '24 hours',
    window: '30 days ahead',
  },
}

export const INITIAL_TIME_OFF = [
  {
    id: 'off-oct-15',
    month: 'OCT',
    rangeLabel: '15–18',
    startDay: 15,
    endDay: 18,
    note: 'Travelling',
    subtitle: 'Unavailable all day',
  },
]
