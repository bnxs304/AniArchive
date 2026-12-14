// Subdomain detection and management utilities

/**
 * Get the current subdomain from the hostname
 * @returns {string|null} The subdomain or null if on main domain
 */
export const getCurrentSubdomain = () => {
  if (typeof window === 'undefined') return null
  
  const hostname = window.location.hostname
  
  // Handle localhost development
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    // Check for port-based subdomain simulation
    const port = window.location.port
    if (port === '3001') return 'coventry'
    if (port === '3002') return 'birmingham'
    if (port === '3003') return 'london'
    if (port === '3004') return 'manchester'
    if (port === '3005' || port === '3006') return 'leicester' // Support both ports
    if (port === '3007') return 'wolverhampton'
    if (port === '3008') return 'stafford'
    if (port === '3009') return 'telford'
    if (port === '3010') return 'burtonupontrent'
    if (port === '3011') return 'halesowen'
    if (port === '3012') return 'redditch'
    if (port === '3013') return 'warwick'
    if (port === '3014') return 'gloucester'
    if (port === '3015') return 'kidderminster'
    if (port === '3016') return 'stourbridge'
    if (port === '3017') return 'rugby'
    if (port === '3018') return 'warrington'
    if (port === '3019') return 'wirral'
    if (port === '3020') return 'hereford'
    if (port === '3021') return 'lincoln'
    return null
  }
  
  // Handle production subdomains
  const parts = hostname.split('.')
  if (parts.length >= 3) {
    const subdomain = parts[0]
    return subdomain !== 'www' ? subdomain : null
  }
  
  return null
}

/**
 * Check if we're on a subdomain
 * @returns {boolean}
 */
export const isSubdomain = () => {
  return getCurrentSubdomain() !== null
}

/**
 * Get the main domain URL
 * @returns {string}
 */
export const getMainDomainUrl = () => {
  if (typeof window === 'undefined') return ''
  
  const hostname = window.location.hostname
  const protocol = window.location.protocol
  
  // Handle localhost development
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return `${protocol}//${hostname}:3000`
  }
  
  // Handle production
  const parts = hostname.split('.')
  if (parts.length >= 2) {
    const domain = parts.slice(-2).join('.')
    return `${protocol}//${domain}`
  }
  
  return `${protocol}//${hostname}`
}

/**
 * Get subdomain URL for a specific city
 * @param {string} city - The city subdomain
 * @returns {string}
 */
export const getSubdomainUrl = (city) => {
  if (typeof window === 'undefined') return ''
  
  const hostname = window.location.hostname
  const protocol = window.location.protocol
  
  // Handle localhost development
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    const port = city === 'coventry' ? '3001' : 
                 city === 'birmingham' ? '3002' :
                 city === 'london' ? '3003' :
                 city === 'manchester' ? '3004' :
                 city === 'leicester' ? '3005' :
                 city === 'wolverhampton' ? '3007' :
                 city === 'stafford' ? '3008' :
                 city === 'telford' ? '3009' :
                 city === 'burtonupontrent' ? '3010' :
                 city === 'halesowen' ? '3011' :
                 city === 'redditch' ? '3012' :
                 city === 'warwick' ? '3013' :
                 city === 'gloucester' ? '3014' :
                 city === 'kidderminster' ? '3015' :
                 city === 'stourbridge' ? '3016' :
                 city === 'rugby' ? '3017' :
                 city === 'warrington' ? '3018' :
                 city === 'wirral' ? '3019' :
                 city === 'hereford' ? '3020' :
                 city === 'lincoln' ? '3021' : '3000'
    return `${protocol}//${hostname}:${port}`
  }
  
  // Handle production
  const parts = hostname.split('.')
  if (parts.length >= 2) {
    const domain = parts.slice(-2).join('.')
    return `${protocol}//${city}.${domain}`
  }
  
  return `${protocol}//${city}.${hostname}`
}

/**
 * Redirect to subdomain
 * @param {string} city - The city subdomain
 */
export const redirectToSubdomain = (city) => {
  const subdomainUrl = getSubdomainUrl(city)
  window.location.href = subdomainUrl
}

/**
 * Redirect to main domain
 */
export const redirectToMainDomain = () => {
  const mainDomainUrl = getMainDomainUrl()
  window.location.href = mainDomainUrl
}

/**
 * Get navigation items based on current context
 * @param {string} currentSubdomain - Current subdomain
 * @returns {Array} Navigation items
 */
export const getNavigationItems = (currentSubdomain) => {
  const baseItems = [
    { label: 'About', href: '/about', ariaLabel: 'Learn more about AniArchive' }
  ]
  
  if (currentSubdomain) {
    // Subdomain navigation
    return [
      { label: 'Get Involved', href: '#get-involved', ariaLabel: 'Get involved with AniArchive', hasDropdown: true },
      { label: 'FAQ', href: '/faq', ariaLabel: 'Frequently asked questions' },
      { label: 'About', href: '/about', ariaLabel: 'Learn more about AniArchive' }
    ]
  } else {
    // Main domain navigation
    return [
      { label: 'Get Involved', href: '#get-involved', ariaLabel: 'Get involved with AniArchive', hasDropdown: true },
      { label: 'FAQ', href: '/faq', ariaLabel: 'Frequently asked questions' },
      { label: 'About', href: '/about', ariaLabel: 'Learn more about AniArchive' }
    ]
  }
}

/**
 * Get dropdown items for "Get Involved" section
 * @returns {Array} Dropdown items
 */
export const getGetInvolvedItems = () => {
  return [
    { label: 'Become a Vendor', href: '/vendor', ariaLabel: 'Apply to become a vendor' },
    { label: 'Become a Volunteer', href: '/volunteers', ariaLabel: 'Apply to volunteer with us' },
    { label: 'Become a Guest', href: '/guests', ariaLabel: 'Apply to be a guest/performer' }
  ]
}

/**
 * Get SEO configuration for current subdomain
 * @param {string} subdomain - Current subdomain
 * @returns {Object} SEO configuration
 */
export const getSubdomainSEOConfig = (subdomain) => {
  const seoConfigs = {
    leicester: {
      title: "Anime Con Leicester 2025 | November 8th | AniArchive - Premier Anime & Gaming Event",
      description: "Join Anime Con Leicester 2025 on November 8th at De Montfort Students' Union. Experience epic anime and gaming activities including cosplay competitions, artist alley, retro gaming, TCG tournaments, and exclusive merchandise. Book your tickets now!",
      keywords: "aniarchive, anime con leicester 2025, anime convention leicester, gaming convention leicester, Leicester anime event, Leicester gaming convention, DMU anime event, cosplay competition UK, artist alley UK, retro gaming UK, TCG tournament UK, anime merchandise UK, november 8th 2025",
      canonical: "https://leicester.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/08nov25.png",
      twitterImage: "https://www.theaniarchive.com/images/08nov25.png",
      structuredData: {
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
          "@type": "Place",
          "name": "De Montfort Students' Union",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "De Montfort Students' Union, Campus Centre Building, Mill Ln, Leicester LE2 7DR",
            "addressLocality": "Leicester",
            "addressCountry": "GB"
          }
        }
      }
    },
    coventry: {
      title: "AniArchive Coventry | Premier Anime & Gaming Event | The Box Fargo Village",
      description: "Join AniArchive Coventry for an epic anime and gaming convention at The Box Fargo Village. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in the heart of Coventry.",
      keywords: "aniarchive coventry, anime convention coventry, gaming convention coventry, Coventry anime event, Coventry gaming convention, Midlands anime event, The Box Fargo Village, anime event Coventry, gaming event Coventry",
      canonical: "https://coventry.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    birmingham: {
      title: "AniArchive Birmingham | Premier Anime & Gaming Event",
      description: "Join AniArchive Birmingham for an epic anime and gaming convention. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Birmingham.",
      keywords: "aniarchive birmingham, anime convention birmingham, gaming convention birmingham, Birmingham anime event, Birmingham gaming convention, anime event Birmingham, gaming event Birmingham",
      canonical: "https://birmingham.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    london: {
      title: "AniArchive London | Premier Anime & Gaming Event",
      description: "Join AniArchive London for an epic anime and gaming convention. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in London.",
      keywords: "aniarchive london, anime convention london, gaming convention london, London anime event, London gaming convention, anime event London, gaming event London",
      canonical: "https://london.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    manchester: {
      title: "AniArchive Manchester | Premier Anime & Gaming Event",
      description: "Join AniArchive Manchester for an epic anime and gaming convention. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Manchester.",
      keywords: "aniarchive manchester, anime convention manchester, gaming convention manchester, Manchester anime event, Manchester gaming convention, anime event Manchester, gaming event Manchester",
      canonical: "https://manchester.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    wolverhampton: {
      title: "AniArchive Wolverhampton | Premier Anime & Gaming Event",
      description: "Join AniArchive Wolverhampton for an epic anime and gaming convention. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Wolverhampton.",
      keywords: "aniarchive wolverhampton, anime convention wolverhampton, gaming convention wolverhampton, Wolverhampton anime event, Wolverhampton gaming convention, anime event Wolverhampton, gaming event Wolverhampton",
      canonical: "https://wolverhampton.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    stafford: {
      title: "Anime Con Stafford | Premier Anime & Gaming Event",
      description: "Join us inStafford for an epic anime and gaming convention. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Stafford.",
      keywords: "aniarchive stafford, anime convention stafford, gaming convention stafford, Stafford anime event, Stafford gaming convention, anime event Stafford, gaming event Stafford",
      canonical: "https://stafford.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    telford: {
      title: "AniArchive Market Telford | Premier Anime & Gaming Event",
      description: "Join AniArchive Telford for an epic anime market.",
      keywords: "aniarchive telford, anime market telford, gaming market telford, Telford anime market, Telford gaming market, anime market Telford, gaming market Telford",
      canonical: "https://telford.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    burtonupontrent: {
      title: "AniArchive Burton Upon Trent | Premier Anime & Gaming Event",
      description: "Join AniArchive Burton Upon Trent for an epic anime and gaming convention. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Burton Upon Trent.",
      keywords: "aniarchive burtonupontrent, anime convention burtonupontrent, gaming convention burtonupontrent, Burton Upon Trent anime event, Burton Upon Trent gaming convention, anime event Burton Upon Trent, gaming event Burton Upon Trent",
      canonical: "https://burtonupontrent.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    halesowen: {
      title: "AniArchive Halesowen | Premier Anime & Gaming Event",
      description: "Join AniArchive Halesowen for an epic anime and gaming convention. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Halesowen.",
      keywords: "aniarchive halesowen, anime convention halesowen, gaming convention halesowen, Halesowen anime event, Halesowen gaming convention, anime event Halesowen, gaming event Halesowen",
      canonical: "https://halesowen.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    redditch: {
      title: "AniArchive Redditch | Premier Anime Market",
      description: "Join AniArchive Redditch for an epic anime market. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Redditch.",
      keywords: "aniarchive redditch, anime market redditch, gaming market redditch, Redditch anime market, Redditch gaming market, anime market Redditch, gaming market Redditch",
      canonical: "https://redditch.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    warwick: {
      title: "AniArchive Warwick | Premier Anime Event",
      description: "Join AniArchive Warwick for an epic anime market. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Warwick.",
      keywords: "aniarchive warwick, anime market warwick, gaming market warwick, Warwick anime market, Warwick gaming market, anime market Warwick, gaming market Warwick",
      canonical: "https://warwick.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    gloucester: {
      title: "AniArchive Gloucester | Premier Anime Market",
      description: "Join AniArchive Gloucester for an epic anime market. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Gloucester.",
      keywords: "aniarchive gloucester, anime market gloucester, gaming market gloucester, Gloucester anime market, Gloucester gaming market, anime market Gloucester, gaming market Gloucester",
      canonical: "https://gloucester.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    kidderminster: {
      title: "AniArchive Kidderminster | Premier Anime Market",
      description: "Join AniArchive Kidderminster for an epic anime market. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Kidderminster.",
      keywords: "aniarchive kidderminster, anime market kidderminster, gaming market kidderminster, Kidderminster anime market, Kidderminster gaming market, anime market Kidderminster, gaming market Kidderminster",
      canonical: "https://kidderminster.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    rugby: {
      title: "AniArchive Rugby | Premier Anime Market",
      description: "Join AniArchive Rugby for an epic anime market. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Rugby.",
      keywords: "aniarchive rugby, anime market rugby, gaming market rugby, Rugby anime market, Rugby gaming market, anime market Rugby, gaming market Rugby",
      canonical: "https://rugby.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    warrington: {
      title: "AniArchive Warrington | Premier Anime Market",
      description: "Join AniArchive Warrington for an epic anime market. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Warrington.",
      keywords: "aniarchive warrington, anime market warrington, gaming market warrington, Warrington anime market, Warrington gaming market, anime market Warrington, gaming market Warrington",
      canonical: "https://warrington.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    wirral: {
      title: "AniArchive Wirral | Premier Anime Market",
      description: "Join AniArchive Wirral for an epic anime market. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Wirral.",
      keywords: "aniarchive wirral, anime market wirral, gaming market wirral, Wirral anime market, Wirral gaming market, anime market Wirral, gaming market Wirral",
      canonical: "https://wirral.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    hereford: {
      title: "AniArchive Hereford | Premier Anime Market",
      description: "Join AniArchive Hereford for an epic anime market. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Hereford.",
      keywords: "aniarchive hereford, anime market hereford, gaming market hereford, Hereford anime market, Hereford gaming market, anime market Hereford, gaming market Hereford",
      canonical: "https://hereford.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    },
    lincoln: {
      title: "AniArchive Lincoln | Premier Anime Market",
      description: "Join AniArchive Lincoln for an epic anime market. Experience retro gaming, cosplay competitions, artist alley, TCG tournaments, and exclusive merchandise in Lincoln.",
      keywords: "aniarchive lincoln, anime market lincoln, gaming market lincoln, Lincoln anime market, Lincoln gaming market, anime market Lincoln, gaming market Lincoln",
      canonical: "https://lincoln.theaniarchive.com/",
      ogImage: "https://www.theaniarchive.com/images/logo.png",
      twitterImage: "https://www.theaniarchive.com/images/logo.png"
    }
  }

  return seoConfigs[subdomain] || null
}

/**
 * Get canonical URL for current page
 * @param {string} path - Current path
 * @param {string} subdomain - Current subdomain
 * @returns {string} Canonical URL
 */
export const getCanonicalUrl = (path = '/', subdomain = null) => {
  const baseUrl = subdomain ? `https://${subdomain}.theaniarchive.com` : 'https://www.theaniarchive.com'
  return `${baseUrl}${path}`
}

/**
 * Get Open Graph image URL for current subdomain
 * @param {string} subdomain - Current subdomain
 * @returns {string} OG image URL
 */
export const getOGImageUrl = (subdomain = null) => {
  const seoConfig = getSubdomainSEOConfig(subdomain)
  return seoConfig ? seoConfig.ogImage : 'https://www.theaniarchive.com/images/logo.png'
}

/**
 * Get Twitter image URL for current subdomain
 * @param {string} subdomain - Current subdomain
 * @returns {string} Twitter image URL
 */
export const getTwitterImageUrl = (subdomain = null) => {
  const seoConfig = getSubdomainSEOConfig(subdomain)
  return seoConfig ? seoConfig.twitterImage : 'https://www.theaniarchive.com/images/logo.png'
}

/**
 * Check if subdomain is active (has upcoming events)
 * @param {string} subdomain - Subdomain to check
 * @returns {boolean} Whether subdomain is active
 */
export const isSubdomainActive = (subdomain) => {
  const activeSubdomains = ['leicester', 'wolverhampton'] // Add more as events become active
  return activeSubdomains.includes(subdomain)
}

/**
 * Get list of all active subdomains
 * @returns {Array} List of active subdomains
 */
export const getActiveSubdomains = () => {
  return ['leicester', 'wolverhampton'] // Add more as events become active
}

/**
 * Get subdomain-specific sitemap URL
 * @param {string} subdomain - Subdomain
 * @returns {string} Sitemap URL
 */
export const getSubdomainSitemapUrl = (subdomain) => {
  return `https://${subdomain}.theaniarchive.com/sitemap.xml`
}