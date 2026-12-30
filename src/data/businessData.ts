export const BUSINESS = {
  name: 'Om Sai Plumbing',
  phoneDisplay: '+91 9096260176',
  phoneShort: '9096260176',
  phoneHref: 'tel:+919096260176',
  whatsappNumber: '919096260176',
  address:
    'S.NO 16/17/3, FL-104, OM SAIBG, Jagtap Patil Park, Pimple Gurav, Pune, Maharashtra – 411061.',
  addressShort:
    'S.NO 16/17/3, FL-104, OM SAIBG, Jagtap Patil Park, Pimple Gurav, Pune – 411061.',
  primaryLocation: 'Pimple Gurav, Pune',
  generalWhatsAppMessage:
    'Hello Om Sai Plumbing, I found your website and would like to enquire about your plumbing services.',
} as const

export function getWhatsAppUrl(message: string = BUSINESS.generalWhatsAppMessage): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export interface NavLink {
  label: string
  href: string
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Plumbing Services', href: '#services' },
  { label: 'Bathroom Fittings', href: '#bathroom-fittings' },
  { label: 'About Us', href: '#about' },
  { label: 'Service Areas', href: '#service-areas' },
  { label: 'Contact', href: '#contact' },
]

export interface ServiceItem {
  id: number
  title: string
  description: string
  iconName:
    | 'droplets'
    | 'bath'
    | 'waves'
    | 'container'
    | 'gauge'
    | 'flame'
    | 'pipe'
    | 'toilet'
    | 'layers'
    | 'shower'
    | 'circle'
    | 'wrench'
    | 'sink'
    | 'washing'
    | 'faucet'
    | 'valve'
    | 'alert'
  whatsappMessage: string
}

export interface ServiceCategoryData {
  id: string
  anchorId?: string
  label: string
  title: string
  subtitle: string
  services: ServiceItem[]
}

export const SERVICE_CATEGORIES: ServiceCategoryData[] = [
  {
    id: 'pipeline-services',
    label: 'Category 01',
    title: 'Plumbing & Pipeline Services',
    subtitle:
      'Leakage detection, residential pipeline extensions, drainage clearing, tank connections, and water pressure solutions.',
    services: [
      {
        id: 1,
        title: 'Concealed Pipe Leakage Detection & Repair',
        description:
          'Identification and repair of concealed pipe leakages, wall and ceiling dampness, bathroom floor leakage, and plumbing pressure testing.',
        iconName: 'droplets',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need concealed pipe leakage detection and repair. Please contact me.',
      },
      {
        id: 2,
        title: 'Complete Bathroom & Kitchen Plumbing Fitting',
        description:
          'New plumbing installations, complete bathroom and kitchen piping, renovation plumbing, and residential water supply connections.',
        iconName: 'bath',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need complete bathroom and kitchen plumbing fitting. Please contact me.',
      },
      {
        id: 3,
        title: 'Drainage & Mainline Blockage Removal',
        description:
          'Choked drainage chambers, sewer line clearing, main pipe blockage removal, and replacement of damaged pipelines.',
        iconName: 'waves',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need drainage and mainline blockage removal. Please contact me.',
      },
      {
        id: 4,
        title: 'Water Tank Installation & Pipe Fitting',
        description:
          'Overhead and underground water tank connections, float valve installation, and overflow pipe setup.',
        iconName: 'container',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need water tank installation and pipe fitting. Please contact me.',
      },
      {
        id: 5,
        title: 'Pressure Pump & Booster Pump Installation/Repair',
        description:
          'Low water pressure solutions, automatic pressure pump installation, and pump-related plumbing repairs.',
        iconName: 'gauge',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need pressure pump or booster pump installation/repair. Please contact me.',
      },
      {
        id: 6,
        title: 'Solar Water Heater & Geyser Plumbing',
        description:
          'Hot and cold water CPVC line installation, inlet and outlet valve fittings, and geyser plumbing connections.',
        iconName: 'flame',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need solar water heater or geyser plumbing work. Please contact me.',
      },
      {
        id: 7,
        title: 'CPVC, UPVC, PVC & GI Pipeline Work',
        description:
          'New water pipeline extensions, pipe replacement, and rusted GI pipeline replacement.',
        iconName: 'pipe',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need CPVC, UPVC, PVC or GI pipeline work. Please contact me.',
      },
    ],
  },
  {
    id: 'bathroom-sanitaryware',
    anchorId: 'bathroom-fittings',
    label: 'Category 02',
    title: 'Bathroom & Sanitaryware Fittings',
    subtitle:
      'Careful installation and repair of toilets, concealed cisterns, diverters, wash basins, and everyday bathroom fixtures.',
    services: [
      {
        id: 8,
        title: 'Western & Indian Toilet Installation & Repair',
        description:
          'Wall-hung and floor-mounted WC installation, commode replacement, and toilet plumbing repairs.',
        iconName: 'toilet',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need Western or Indian toilet installation/repair. Please contact me.',
      },
      {
        id: 9,
        title: 'Concealed Cistern & Flush Tank Repair',
        description:
          'Flush valve and flush button repairs for Jaquar, Parryware, Hindware, and Cera systems.',
        iconName: 'layers',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need concealed cistern or flush tank repair. Please contact me.',
      },
      {
        id: 10,
        title: 'Diverter, Wall Mixer & Shower Fitting',
        description:
          'Concealed diverter body installation, wall mixer fitting, rain shower and overhead shower installation.',
        iconName: 'shower',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need diverter, wall mixer or shower fitting. Please contact me.',
      },
      {
        id: 11,
        title: 'Wash Basin & Pedestal Installation',
        description:
          'Countertop basin fitting, pedestal basin installation, waste coupling, and bottle trap installation.',
        iconName: 'circle',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need wash basin or pedestal installation. Please contact me.',
      },
      {
        id: 12,
        title: 'Health Faucet & Angle Cock Replacement',
        description:
          'Jet spray installation, angle cock replacement, and bathroom water connection repairs.',
        iconName: 'wrench',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need health faucet or angle cock replacement. Please contact me.',
      },
    ],
  },
  {
    id: 'kitchen-appliance',
    label: 'Category 03',
    title: 'Kitchen & Appliance Plumbing',
    subtitle:
      'Clean sink fittings, drainage repair, and dedicated water inlet and outlet connections for home appliances.',
    services: [
      {
        id: 13,
        title: 'Kitchen Sink Installation & Unclogging',
        description:
          'Stainless steel and quartz sink installation, clogged sink drainage repair, and waste pipe connections.',
        iconName: 'sink',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need kitchen sink installation or unclogging. Please contact me.',
      },
      {
        id: 14,
        title: 'Washing Machine, Dishwasher & RO Water Purifier Fitting',
        description:
          'Water inlet and outlet valve installation, drainage connections, and appliance plumbing setup.',
        iconName: 'washing',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need washing machine, dishwasher or RO water purifier plumbing fitting. Please contact me.',
      },
    ],
  },
  {
    id: 'routine-emergency',
    label: 'Category 04',
    title: 'Routine & Emergency Plumbing Repairs',
    subtitle:
      'Everyday tap repairs, flow control valve replacements, and assistance for urgent pipe leaks.',
    services: [
      {
        id: 15,
        title: 'Tap & Faucet Leakage Repair',
        description:
          'Spindle replacement, cartridge replacement, leaking tap repairs, and broken faucet removal.',
        iconName: 'faucet',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need tap and faucet leakage repair. Please contact me.',
      },
      {
        id: 16,
        title: 'Ball Valve, Gate Valve & NRV Replacement',
        description:
          'Water flow control valve replacement and non-return valve installation.',
        iconName: 'valve',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need ball valve, gate valve or NRV replacement. Please contact me.',
      },
      {
        id: 17,
        title: 'Emergency Plumbing Service',
        description:
          'Assistance with burst pipes, sudden mainline leakage, and urgent residential plumbing problems.',
        iconName: 'alert',
        whatsappMessage:
          'Hello Om Sai Plumbing, I need urgent emergency plumbing assistance. Please call me back.',
      },
    ],
  },
]

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Wide Range of Plumbing Services',
    description:
      'From minor tap repairs to complete residential plumbing installations.',
  },
  {
    title: 'Practical Plumbing Solutions',
    description:
      'Solutions for leakage, drainage, water pressure, and pipeline problems.',
  },
  {
    title: 'Bathroom & Kitchen Expertise',
    description:
      'Installation and repair of common bathroom and kitchen plumbing fixtures.',
  },
  {
    title: 'Convenient Local Contact',
    description:
      'Speak directly with the business to discuss your plumbing requirements.',
  },
  {
    title: 'Multiple Plumbing Requirements',
    description:
      'One contact for pipeline work, sanitaryware fitting, drainage, and routine plumbing repairs.',
  },
]

export const PLUMBING_PROBLEMS = [
  'Water leaking from concealed pipes.',
  'Damp walls or ceiling due to leakage.',
  'Low water pressure in bathrooms.',
  'Blocked kitchen sink.',
  'Toilet flush not working.',
  'Leaking taps and faucets.',
  'Burst water pipelines.',
  'Geyser and water tank connection problems.',
]

export const SERVICE_AREAS = [
  { name: 'Pimple Gurav', isPrimary: true },
  { name: 'Pimple Saudagar', isPrimary: false },
  { name: 'Sangvi', isPrimary: false },
  { name: 'New Sangvi', isPrimary: false },
  { name: 'Old Sangvi', isPrimary: false },
  { name: 'Dapodi', isPrimary: false },
  { name: 'Aundh', isPrimary: false },
  { name: 'Wakad', isPrimary: false },
  { name: 'Baner', isPrimary: false },
  { name: 'Nearby areas of Pune', isPrimary: false },
]

export interface FAQItem {
  question: string
  answer: string
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Do you provide plumbing services in Pimple Gurav?',
    answer:
      'Yes. Om Sai Plumbing is based in Pimple Gurav, Pune. Contact us to discuss service availability at your location.',
  },
  {
    question: 'Do you repair concealed pipe leakages?',
    answer:
      'Yes. Concealed pipe leakage detection and repair is among the listed plumbing services.',
  },
  {
    question: 'Do you provide complete bathroom plumbing installation?',
    answer:
      'Yes. Services include bathroom plumbing fitting, pipeline installation, sanitaryware fitting, and fixture installation.',
  },
  {
    question: 'Can you repair leaking taps and faucets?',
    answer:
      'Yes. Tap leakage repairs, spindle changes, cartridge replacement, and broken tap removal are available.',
  },
  {
    question: 'Do you install Western and Indian toilets?',
    answer:
      'Yes. WC installation, replacement, and repair are among the services offered.',
  },
  {
    question: 'Do you provide kitchen sink plumbing?',
    answer:
      'Yes. Kitchen sink installation, drain connections, and unclogging services are available.',
  },
  {
    question: 'Can you help with low water pressure?',
    answer:
      'Yes. Pressure pump and booster pump installation and repair are among the listed services.',
  },
  {
    question: 'Do you install water tanks and geyser connections?',
    answer:
      'Yes. Water tank pipe fittings and solar water heater and geyser plumbing connections are offered.',
  },
  {
    question: 'How can I contact Om Sai Plumbing?',
    answer:
      'Call or WhatsApp 9096260176 to discuss your plumbing requirements.',
  },
  {
    question: 'Do you provide emergency plumbing services?',
    answer:
      'Emergency plumbing assistance is listed for burst pipes and sudden mainline leakage. Contact the business to confirm availability.',
  },
]

export const POPULAR_SERVICES_FOOTER = [
  { label: 'Leakage Repair', href: '#services' },
  { label: 'Bathroom Plumbing', href: '#bathroom-fittings' },
  { label: 'Kitchen Plumbing', href: '#kitchen-appliance' },
  { label: 'Toilet Installation', href: '#bathroom-fittings' },
  { label: 'Drainage Cleaning', href: '#pipeline-services' },
  { label: 'Water Tank Fitting', href: '#pipeline-services' },
]
