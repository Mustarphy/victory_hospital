// Single source of truth for hospital contact details. Update here only.
/** The official website address, used for canonical and social-sharing links. */
export const siteUrl = 'https://victoryspecialisthospital.com'

// Official address as confirmed by the hospital. Shown on the site and used for Google Maps.
const fullAddress = 'No 6 Ajegunle Street, Oke Sopen, Obada Station, Abattoir, Ijebu Igbo, Ogun State'

export const hospital = {
  name: 'Victory Specialist Hospital',
  // Official designation, shown with the name wherever the full official name is appropriate.
  designation: 'Centre for Reproductive Health',
  fullName: 'Victory Specialist Hospital (Centre for Reproductive Health)',
  established: 1991,
  // Official establishment date (3 May 1991). Years of service are calculated from it.
  establishedOn: '1991-05-03',
  locality: 'Ijebu Igbo',
  shortAddress: 'Oke Sopen, Ijebu Igbo, Ogun State',
  address: {
    full: fullAddress,
    lines: ['No 6 Ajegunle Street, Oke Sopen', 'Obada Station, Abattoir', 'Ijebu Igbo, Ogun State'],
  },
  // Confirmed official hotline. Do not substitute another number.
  phone: {
    display: '09118179778',
    href: 'tel:09118179778',
  },
  // Official email for appointment requests and enquiries.
  email: {
    address: 'info@victoryspecialisthospital.com',
    href: 'mailto:info@victoryspecialisthospital.com',
  },
  hours: 'Open 24 hours daily, 7 days a week',
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`,
  // Map on the Contact page, searched from the official address (no API key needed).
  // Set to null to show the placeholder panel instead.
  mapEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=16&output=embed`,
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Health & Wellness', to: '/health-resources' },
  { label: 'Contact', to: '/contact' },
]

/** Completed years since a YYYY-MM-DD date (a year counts once its anniversary has passed). */
export const completedYearsSince = (isoDate, today = new Date()) => {
  const [year, month, day] = isoDate.split('-').map(Number)
  const anniversaryPassed =
    today.getMonth() + 1 > month || (today.getMonth() + 1 === month && today.getDate() >= day)
  return today.getFullYear() - year - (anniversaryPassed ? 0 : 1)
}

/** Completed years of service, always current (35 from 3 May 2026, 36 from 3 May 2027, ...). */
export const yearsOfService = () => completedYearsSince(hospital.establishedOn)
