// Import event poster images
import aug2nd25Image from '../images/aug2nd25.png'
import feb26Image from '../images/26feb25.png'
import feb5Image from '../images/5feb25.png'
import dec11Image from '../images/11dec24.png'
import dec5Image from '../images/5dec24.png'
import feb28Image from '../images/28feb24.png'
import nov8th25Image from '../images/08Nov25.png'
import jan3rd26Image from '../images/03jan26.png'
import feb15th26Image from '../images/15feb26.jpeg'
import telfordmarket2026 from '../images/telfordmarket2026.jpeg'
import burtonupontrentmarket2026 from '../images/02may2026.jpeg'
import halesowenmarket2026 from '../images/23may2026.jpeg'
import redditchmarket2026 from '../images/20june26.jpeg'
import warwickmarket2026 from '../images/04july26.png'
import gloucestermarket2026 from '../images/19july26.jpeg'
import kidderminstermarket2026 from '../images/1aug26.jpeg'
import stafford31aug26 from '../images/31aug26.png'
import telford29aug26 from '../images/29aug26.png'
import warwickmarket21nov26 from '../images/21nov26.png'
import stourbridge29nov26 from '../images/29nov26.png'
import rugby12dec26 from '../images/12dec26.png'
import warrington19dec26 from '../images/19dec26.png'
import wirral20dec26 from '../images/20dec26.png'
import hereford26dec26 from '../images/26dec26.png'
import lincoln28dec26 from '../images/28dec26.png'
import wolverhampton2jan27 from '../images/02jan27.png'
import coventry3jan27 from '../images/03jan27.png'

// City-specific variables
export const cityVariables = {
  leicester: {
    name: 'Leicester',
    subdomain: 'leicester',
    coordinates: { lat: 52.6386, lng: -1.1380 },
    timezone: 'Europe/London',
    currency: 'GBP',
    language: 'en-GB'
  },
  wolverhampton: {
    name: 'Wolverhampton',
    subdomain: 'wolverhampton',
    coordinates: { lat: 52.5963, lng: -2.1337 },
    timezone: 'Europe/London',
    currency: 'GBP',
    language: 'en-GB'
  },
  burtonupontrent: {
    name: 'Burton Upon Trent',
    subdomain: 'burtonupontrent',
    coordinates: { lat: 52.778188188110256, lng: -1.6059588824985027},
    timezone: 'Europe/London',
    currency: 'GBP',
    language: 'en-GB'
  },
  halesowen: {
    name: 'Halesowen',
    subdomain: 'halesowen',
    coordinates: { lat: 52.46666666666666, lng: -2.0666666666666664},
    timezone: 'Europe/London',
    currency: 'GBP',
    language: 'en-GB'
  },
  redditch: {
    name: 'Redditch',
    subdomain: 'redditch',
    coordinates: { lat: 52.309086, lng: -1.940272},
    timezone: 'Europe/London',
    currency: 'GBP',
    language: 'en-GB'
  },
  warwick: {
    name: 'Warwick',
    subdomain: 'warwick',
    coordinates: { lat: 52.29166666666666, lng: -1.8966666666666667},
    timezone: 'Europe/London',
    currency: 'GBP',
    language: 'en-GB'
  },
  gloucester: {
    name: 'Gloucester',
    subdomain: 'gloucester',
    coordinates: { lat: 51.86111111111111, lng: -2.2416666666666668},
    timezone: 'Europe/London',
    currency: 'GBP',
    language: 'en-GB'
  },
  stourbridge: {
    name: 'Stourbridge',
    subdomain: 'stourbridge',
    coordinates: { lat: 52.45497372934855, lng: -2.1386291727872333},
    timezone: 'Europe/London',
    currency: 'GBP',
    language: 'en-GB'
  },
  coventry: {
    name: 'Coventry',
    subdomain: 'coventry',
    coordinates: { lat: 52.408179870899914, lng: -1.4938118363939707},
    timezone: 'Europe/London',
    currency: 'GBP',
    language: 'en-GB'
  },
}

// Event status management utilities
export const getEventStatus = (eventDate, eventTime) => {
  const now = new Date()
  
  // Parse date more robustly for mobile compatibility
  let eventDateTime
  
  try {
    if (eventDate.includes('-')) {
      // Handle ISO format dates (YYYY-MM-DD)
      const timeStr = eventTime.replace(' AM', '').replace(' PM', '')
      eventDateTime = new Date(eventDate + 'T' + timeStr)
    } else if (eventDate.includes('Nov')) {
      // Handle "Sat. 8th Nov. 2025" format
      const parts = eventDate.split(' ')
      const day = parts[1].replace(/\D/g, '') // Extract day number
      const month = '11' // November
      const year = parts[3] // 2025
      const timeStr = eventTime.replace(' AM', '').replace(' PM', '')
      eventDateTime = new Date(`${year}-${month}-${day.padStart(2, '0')}T${timeStr}`)
    } else {
      // Handle other formats
      eventDateTime = new Date(`${eventDate} ${eventTime}`)
    }
    
    // Ensure we have a valid date
    if (isNaN(eventDateTime.getTime())) {
      console.warn('Invalid date format:', eventDate, eventTime)
      return 'past' // Default to past if date parsing fails
    }
  } catch (error) {
    console.warn('Date parsing error:', error, eventDate, eventTime)
    return 'past'
  }
  
  const eventEndTime = new Date(eventDateTime.getTime() + (8 * 60 * 60 * 1000)) // 8 hours duration
  
  console.log('Date comparison:', {
    now: now.toISOString(),
    eventDateTime: eventDateTime.toISOString(),
    eventEndTime: eventEndTime.toISOString(),
    nowTime: now.getTime(),
    eventTime: eventDateTime.getTime(),
    endTime: eventEndTime.getTime()
  })
  
  if (now < eventDateTime) {
    console.log('Event status: upcoming')
    return 'upcoming'
  } else if (now >= eventDateTime && now <= eventEndTime) {
    console.log('Event status: ongoing')
    return 'ongoing'
  } else {
    console.log('Event status: past')
    return 'past'
  }
}

export const getDaysUntilEvent = (eventDate) => {
  const now = new Date()
  
  // Parse date more robustly for mobile compatibility
  let eventDateTime
  
  try {
    if (eventDate.includes('-')) {
      // Handle ISO format dates (YYYY-MM-DD)
      eventDateTime = new Date(eventDate + 'T00:00:00')
    } else if (eventDate.includes('Nov')) {
      // Handle "Sat. 8th Nov. 2025" format
      const parts = eventDate.split(' ')
      const day = parts[1].replace(/\D/g, '') // Extract day number
      const month = '11' // November
      const year = parts[3] // 2025
      eventDateTime = new Date(`${year}-${month}-${day.padStart(2, '0')}T00:00:00`)
    } else {
      // Handle other formats
      eventDateTime = new Date(eventDate)
    }
    
    // Ensure we have a valid date
    if (isNaN(eventDateTime.getTime())) {
      console.warn('Invalid date format:', eventDate)
      return 0 // Default to 0 if date parsing fails
    }
  } catch (error) {
    console.warn('Date parsing error:', error, eventDate)
    return 0
  }
  
  const diffTime = eventDateTime - now
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

// Comprehensive event data structure
export const eventsData = {
  /* example event data
  leicester: {
    id: 'leicester-nov-2025',
    city: 'leicester',
    title: 'Anime Con Leicester 2025',
    date: "Sat. 8th Nov. 2025",
    time: "10:00 AM - 5:30 PM",
    image: nov8th25Image,
    status: getEventStatus("2025-11-08", "10:00 AM"),
    daysUntil: getDaysUntilEvent("2025-11-08"),
    venue: {
      name: "De Montfort Students' Union",
      address: "De Montfort Students' Union, Campus Centre Building, Mill Ln, Leicester LE2 7DR",
      coordinates: {
        lat: 52.62983181222611,
        lng: -1.1384354536718413
      }
    },
    description: "Join us for an exciting anime convention at De Montfort University! Experience retro gaming, anime themed trivia and challenges, the latest merchandise, win prizes, participate in cosplay competitions, and much more.",
    highlights: [
      "Stage Show",
      "Cosplay Competition", 
      "Artist Alley",
      "Retro Gaming Zone",
      "Games and Prizes",
      "Merchandise Market",
    ],
    announcements: [
      "Tickets on sale now!",
      "Limted Vip Tickets available includes free gift!",
      "Vendor, Voulenteer and Guest applications available for this event!"
    ],
    socialMedia: {
      instagram: "https://www.instagram.com/theaniarchive",
      facebook: "https://www.facebook.com/share/1X5nn3uunk/?mibextid=wwXIfr"
    },
    ticketLink: "https://www.eventbrite.co.uk/e/anime-con-leicester-2025-tickets-1687755545269",
    travelInfo: {
      fromBirmingham: "Birmingham New Street → Leicester Station (~45 min via CrossCountry)",
      fromManchester: "Manchester Piccadilly → Leicester Station (~1h 30min via CrossCountry)",
      localTransport: "Walk (~15 min) or  Bus 22/26 to DMU campus"
    }
  }
  stafford: {
    id: '15-feb-2026',
    city: 'stafford',
    title: "Anime Con Stafford 2026",
    date: "Sun. 15th Feb. 2026",
    time: "10:30 AM - 5:30 PM",
    image: feb15th26Image,
    status: 'upcoming',
    highlights: ["Retro Gaming", "Merchandise Market","Cosplay Competition", "Prize Giveaways"],
    venue: {
      name: "SRFC Venue",
      address: "6 Marston Rd, Stafford ST16 3BS",
      coordinates: { lat: 52.819276066291856, lng: -2.1166545517279127}
    },
    timezone: 'Europe/London',
    currency: 'GBP',
    language: 'en-GB',
    description: "Join us for an exciting anime convention at Stafford! Experience retro gaming, anime themed trivia and challenges, the latest merchandise, win prizes, participate in the cosplay competition, and much more.",
    announcements: [
      "Tickets on sale now!",
      "Limited Vip Tickets available includes free gift!",
      "Vendor, Voulenteer and Guest applications available for this event!"
    ],
    socialMedia: {
      instagram: "https://www.instagram.com/theaniarchive",
      facebook: "https://www.facebook.com/share/1X5nn3uunk/?mibextid=wwXIfr"
    },
    ticketLink: "https://www.eventbrite.co.uk/e/stafford-anime-con-2026-tickets-1982108677411?aff=oddtdtcreator",
    travelInfo: {
      fromBirmingham: "Birmingham New Street → Stafford Station (~1h 10min via CrossCountry)",
      localTransport: "Walk (~20 min) from Stafford Town or  Bus/Drive (~5-10 min)"
    }
      */
    hereford: {
      id: '26-dec-2026',
      city: 'hereford',
      title: "Anime Market Hereford 2026",
      date: "2026-12-26",
      time: "10:00 AM - 3:00 PM",
      image: hereford26dec26,
      status: 'upcoming',
      highlights: ["Anime Market", "Merchandise Market"],
      venue: {
        name: "Putson Community Centre",
        address: "Putson Community Centre, Saxon Hall, Hoarwithy Road,Putson, Hereford, HR2 6HE",
        coordinates: { lat: 52.0379603764059, lng: -2.7127734543951436}
      },
      description: "Join us for an exciting anime market at Putson Community Centre! Experience retro gaming, anime themed trivia and challenges, the latest merchandise, win prizes, participate in cosplay competitions, and much more.",
      announcements: [
        "Tickets on sale now!",
      ],
      socialMedia: {
        instagram: "https://www.instagram.com/theaniarchive",
        facebook: "https://www.facebook.com/share/1X5nn3uunk/?mibextid=wwXIfr"
      },
      ticketLink: "https://www.eventbrite.com/e/2006026290636?aff=oddtdtcreator"
    },
    lincoln: {
      id: '28-dec-2026',
      city: 'lincoln',
      title: "Anime Market Lincoln 2026",
      date: "2026-12-28",
      time: "10:00 AM - 3:00 PM",
      image: lincoln28dec26,
      status: 'upcoming',
      highlights: ["Anime Market", "Merchandise Market", "Bank Holiday Special"],
      venue: {
        name: "Ellis suite - Windmill Farm Hotel",
        address: "Ellis suite - Windmill Farm Hotel, Whisby Road, Lincoln, LN6 3QZ",
        coordinates: { lat: 53.200939532731226, lng: -0.6174555865659739}
      },
      description: "Join us for an exciting anime market at Ellis suite - Windmill Farm Hotel! Experience retro gaming, anime themed trivia and challenges, the latest merchandise, win prizes, participate in cosplay competitions, and much more.",
      announcements: [
        "Tickets on sale now!",
      ],
      socialMedia: {
        instagram: "https://www.instagram.com/theaniarchive",
        facebook: "https://www.facebook.com/share/1X5nn3uunk/?mibextid=wwXIfr"
      },
      ticketLink: "https://www.eventbrite.com/e/2006026781103?aff=oddtdtcreator"
    },
    wolverhampton: {
      id: '02-jan-2027',
      city: 'wolverhampton',
      title: "AniArchive Wolverhampton 2027",
      date: "2027-01-02",
      time: "10:00 AM - 3:00 PM",
      image: wolverhampton2jan27,
      status: 'upcoming',
      highlights: ["Anime Market", "Merchandise Market"],
      venue: {
        name: "The Pavillion Club",
        address: "The Pavillion Club, 412 Stafford Road, Wolverhampton, WV10 8JG",
        coordinates: { lat: 52.616036, lng: -2.129888}
      },
        description: "Join us for an exciting anime market at The Pavillion Club! Experience retro gaming, anime themed trivia and challenges, the latest merchandise, win prizes, participate in cosplay competitions, and much more.",
        announcements: [
          "Tickets on sale now!",
        ],
        socialMedia: {
          instagram: "https://www.instagram.com/theaniarchive",
          facebook: "https://www.facebook.com/share/143"
        },
        ticketLink: "https://www.eventbrite.com/e/2006025756037?aff=oddtdtcreator"
      },
    coventry: {
      id: '03-jan-2027',
      city: 'coventry',
      title: "AniArchive Coventry 2027",
      date: "2027-01-03",
      time: "10:00 AM - 3:00 PM",
      image: coventry3jan27,
      status: 'upcoming',
      highlights: ["Anime Market", "Merchandise Market"],
      venue: {
        name: "Fargo Village, The Box",
        address: "Fargo Village, The Box, Far Gosford Street Coventry, CV1 5ED",
        coordinates: { lat: 52.408294, lng: -1.494027}
      },
        description: "Join us for an exciting anime market at Fargo Village, The Box! Experience retro gaming, anime themed trivia and challenges, the latest merchandise, win prizes, participate in cosplay competitions, and much more.",
        announcements: [
          "Tickets on sale now!",
        ],
        socialMedia: {
          instagram: "https://www.instagram.com/theaniarchive",
          facebook: "https://www.facebook.com/share/143"
        },
        ticketLink: "https://www.eventbrite.com/e/2004817105932?aff=oddtdtcreator"
      }
    }

// Past events data
export const pastEventsData = [
  {
    id: '20-dec-2026',
    city: 'wirral',
    title: "Anime Market Wirral 2026",
    date: "2026-12-20",
    time: "10:00 AM - 3:00 PM",
    image: wirral20dec26,
    status: 'past',
  },
  {
    id: '19-dec-2026',
    city: 'warrington',
    title: "Anime Market Warrington 2026",
    date: "2026-12-19",
    time: "10:00 AM - 3:00 PM",
    image: warrington19dec26,
    status: 'past',
  },
  {
    id: '12-dec-2026',
    city: 'rugby',
    title: "Anime Market Rugby 2026",
    date: "2026-12-12",
    time: "10:00 AM - 3:00 PM",
    image: rugby12dec26,
    status: 'past',
  },
  {
    id: '29-nov-2026',
    city: 'stourbridge',
    title: "Anime Market Stourbridge 2026",
    date: "2026-11-29",
    time: "10:00 AM - 3:00 PM",
    image: stourbridge29nov26,
    status: 'past',
  },
  {
    id: '21-nov-2026',
    city: 'warwick',
    title: "Anime Market Warwick 2026",
    date: "2026-11-21",
    time: "10:00 AM - 3:00 PM",
    image: warwickmarket21nov26,
    status: 'past',
  },
  {
    id: '31-aug-2026',
    city: 'stafford',
    title: "Anime Market Stafford 2026",
    date: "2026-08-31",
    time: "10:00 AM - 3:00 PM",
    image: stafford31aug26,
    status: 'past',
    highlights: ["Anime Market", "Merchandise Market", "Bank Holiday Special"],
  },
  {
    id: '29-aug-2026',
    city: 'telford',
    title: "Anime Market Telford 2026",
    date: "2026-08-29",
    time: "10:00 AM - 3:00 PM",
    image: telford29aug26,
    status: 'past',
    highlights: ["Anime Market", "Merchandise Market"],
  },
  {
    id: '01-aug-2026',
    city: 'kidderminster',
    title: "Anime Market Kidderminster 2026",
    date: "2026-08-01",
    time: "10:00 AM - 3:00 PM",
    image: kidderminstermarket2026,
    status: 'past',
  },
  {
    id: '19-july-2026',
    city: 'gloucester',
    title: "Anime Market Gloucester 2026",
    date: "2026-07-19",
    time: "10:00 AM - 3:00 PM",
    image: gloucestermarket2026,
    status: 'past',
    highlights: ["Anime Market", "Merchandise Market"],
  },
  {
    id: '04-july-2026',
    city:'warwick',
    title: "Anime Market Warwick 2026",
    date: "2026-07-04",
    time: "10:00 AM - 3:00 PM",
    image: warwickmarket2026,
    status: 'past',
    highlights: ["Anime Market", "Merchandise Market"],
  },
  {
    id: '20-june-2026',
    city: 'redditch',
    title: "Anime Market Redditch 2026",
    date: "2026-06-20",
    time: "10:00 AM - 3:00 PM",
    image: redditchmarket2026,
    status: 'past',
  },
  {
    id: '02-may-2026',
    city: 'halesowen',
    title: "Anime Market Halesowen 2026",
    date: "2026-05-23",
    time: "Sat 23 May: 10:00 AM - 3:00 PM",
    image: halesowenmarket2026,
    status: 'past',
  },
  {
    id: '02-may-2026',
    city: 'burtonupontrent',
    title: "Anime Market Burton Upon Trent 2026",
    date: "2026-05-02",
    time: "Sat 2 May: 10:00 AM - 4:00 PM",
    image: burtonupontrentmarket2026,
    status: 'past',
  },
  {
    id: '04-apr-2026',
    city: 'telford',
    title: "Anime Market Telford 2026",
    date: "2026-04-04",
    time: "10:00 AM - 5:00 PM",
    image: telfordmarket2026,
    status: 'past',
    highlights: ["Anime Market", "Merchandise Market"],
  },
  {
    id: '15-feb-2026',
    city: 'stafford',
    title: "Anime Market Stafford 2026",
    date: "2026-02-28",
    time: "10:00 AM - 5:00 PM",
    image: feb15th26Image,
    status: 'past',
    highlights: ["Retro Gaming", "Merchandise Market", "Prize Giveaways"]
  },
  {
    id: '3-jan-2026',
    city: 'wolverhampton',
    title: "AniArchive Wolverhampton 2026",
    date: "2026-01-03",
    image: jan3rd26Image,
    status: 'past',
    highlights: ["Retro Gaming", "Merchandise Market"]
  },
  {
      id: '8-nov-2025',
      city: 'leicester',
      title: "AniArchive Leicester 2025",
      date: "2025-11-08",
      image: nov8th25Image,
      status: 'past',
      highlights: ["Retro Gaming", "Merchandise Market"]
  },
  { id: '2-aug-2025',
    city: 'coventry',
    title: "AniArchive Coventry 2025",
    date: "2025-08-02",
    image: aug2nd25Image,
    status: 'past',
    highlights: ["Retro Gaming","Cosplay Competition", "Merchandise Market" ,"Prize Giveaways" , "Stage show"]
  },
  {
    id: '26-feb-2025',
    city: 'leicester',
    title: "DMU Campus Market 2025",
    date: "2025-02-26",
    image: feb26Image,
    status: 'past',
    highlights: ["Gaming", "Merchandise Market"]
  },
  {
    id: '5-feb-2025',
    city: 'leicester',
    title: "DMU Campus Market 2025",
    date: "2025-02-05",
    image: feb5Image,
    status: 'past',
    highlights: ["Retro Gaming", "Merchandise Market"]
  },
  {
    id: '11-dec-2024',
    city: 'leicester',
    title: "DMU Christmas Market 2024",
    date: "2024-12-11",
    image: dec11Image,
    status: 'past',
    highlights: ["Holiday Special", "Christmas Sales", ]
  },
  {
    id: '5-dec-2024',
    city: 'leicester',
    title: "Christmas Market Leicester 2024",
    date: "2024-12-05",
    image: dec5Image,
    status: 'past',
    highlights: ["Early Winter Event", "Merchandise Market"]
  },
  {
    id: '28-feb-2024',
    city: 'leicester',
    title: "Demontfort Market",
    date: "2024-02-28",
    image: feb28Image,
    status: 'past',
    highlights: ["Spring Launch", "New Merchandise", "Student Discounts"]
  }
]

// Subdomain mapping
export const subdomainMapping = {
  'leicester': 'leicester'
}

// Get current event based on subdomain
export const getCurrentEvent = (subdomain) => {
  if (subdomain && eventsData[subdomain]) {
    return eventsData[subdomain]
  }
  return null // blank if no event
}

// Get all upcoming events
export const getUpcomingEvents = () => {
  const upcomingEvents = Object.values(eventsData).filter(event => event.status === 'upcoming')
  console.log('Upcoming events:', upcomingEvents.length, upcomingEvents)
  return upcomingEvents
}

// Get all ongoing events
export const getOngoingEvents = () => {
  return Object.values(eventsData).filter(event => event.status === 'ongoing')
}

// Get all past events
export const getPastEvents = () => {
  return pastEventsData.filter(event => event.status === 'past')
}

/** Subdomains that have a row in `eventsData` (used by API sitemap, etc.) */
export const getActiveSubdomains = () => Object.keys(eventsData)

// Legacy export for backward compatibility — first active event in `eventsData`
export const eventData =
  Object.values(eventsData).find((e) => e && e.status === 'upcoming') ??
  Object.values(eventsData)[0] ??
  null