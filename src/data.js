// Data for the Niyatech Engineers website (real product/image data).

// With `base: './'` in vite.config.js every public asset is referenced
// relatively, so the build works from any folder / sub-path / file://.
export const asset = (p) => (p ? p.replace(/^\//, '') : p);

// Company contact details (as provided by Niyatech Engineers Pvt Ltd).
export const COMPANY = {
  name: 'Niyatech Engineers Pvt Ltd',
  addressLines: ['GROUND, 1ST & 2ND, AS-01, A-Block', 'Govindpuram Hapur Road', 'Ghaziabad, Uttar Pradesh - 201013'],
  addressOneLine: 'GROUND, 1ST & 2ND, AS-01, A-Block, Govindpuram Hapur Road, Ghaziabad, Uttar Pradesh - 201013',
  gst: '09AAICN7661B1ZC',
  phone: '+91 84486 20357',
  phoneHref: 'tel:+918448620357',
  email: 'info@niyatechengineers.com',
};

// Google Maps links (keyless embed, works without an API key).
const MAP_QUERY = COMPANY.name + ', AS-01, A-Block, Govindpuram Hapur Road, Ghaziabad, Uttar Pradesh 201013';
export const MAP = {
  embed: 'https://www.google.com/maps?q=' + encodeURIComponent(MAP_QUERY) + '&z=16&hl=en&output=embed',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(MAP_QUERY),
  view: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(MAP_QUERY),
};

export const NAV = [
  { label: 'Home', route: '/' },
  { label: 'About', route: '/about' },
  { label: 'Products', route: '/products' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'Contact', route: '/contact' },
];

export const SLIDES = [
  { src: '/slider-1.png', alt: 'Machine 1' },
  { src: '/slider-2.png', alt: 'Machine 2' },
  { src: '/slider-3.png', alt: 'Machine 3' },
  { src: '/slider-4.png', alt: 'Machine 4' },
];

export const CATEGORY_TEXT = {
  cij: 'Continuous Inkjet Printer',
  thermal: 'Thermal Inkjet Printer',
  handheld: 'Handheld Inkjet Printer',
  packaging: 'Packaging Machine',
  coding: 'Batch Coding Conveyor',
  laser: 'Laser Marking Machine',
};

export const CATEGORIES = [
  { id: 'cij', icon: '🖨️', title: 'Continuous Inkjet Printers', text: 'F 580, F 540, F 560, F 580pi and more' },
  { id: 'thermal', icon: '🌡️', title: 'Thermal Inkjet Printers', text: 'NT 160, NT 170, NT 1000+ and more' },
  { id: 'handheld', icon: '📱', title: 'Handheld Inkjet Printers', text: 'NT 650e, NT 750, 50MM and more' },
  { id: 'packaging', icon: '📦', title: 'Packaging Machines', text: 'Band Sealer and 25 Kg FR 110' },
  { id: 'laser', icon: '⚡', title: 'Laser Marking Machines', text: 'Stationary Fiber Laser System' },
];

// Products grouped by section id (matches products.html structure)
export const PRODUCTS = [
  // ---- Continuous Inkjet Printers (cij) ----
  {
    id: 'f580',
    model: 'F 580',
    category: 'cij',
    image: '/f580.png',
    desc: 'Simple unipart Ink System with NO lock-out hours. Modular design with plug & play serviceability.',
    specs: ['IP55 rated construction', 'No lock-out hours'],
    price: '\u20B9 On Request',
    note: 'Ex-Works',
  },
  {
    id: 'f540',
    model: 'F 540 CIJ',
    category: 'cij',
    image: '/f540-cij.png',
    desc: 'Simple unipart Ink System with NO lock-out hours. Modular design with plug & play serviceability.',
    specs: ['Color Printing: BLACK', 'Material: SS'],
    price: '\u20B9 1,55,000',
    note: 'On request',
  },
  {
    id: 'f560',
    model: 'F 560 CIJ',
    category: 'cij',
    image: '/f560-cij.png',
    desc: 'Simple unipart Ink System with NO lock-out hours. Modular design with plug & play serviceability.',
    specs: ['Color Printing: BLACK', 'Material: SS'],
    price: '\u20B9 1,65,000',
    note: 'On request',
  },
  {
    id: 'f580pi',
    model: 'F 580pi (White Ink)',
    category: 'cij',
    image: '/f580pi-white-ink.png',
    desc: 'Continuous Inkjet Printer with White ink support.',
    specs: ['Capacity: 5000 PER HOUR', 'Color Printing: WHITE', 'Material: SS'],
    price: '\u20B9 2,50,000',
    note: 'On request',
  },
  {
    id: 'mini-handheld',
    model: 'Mini Handheld Inkjet Printer (NT MINI)',
    category: 'cij',
    image: '/mini-handheld.png',
    desc: 'Compact mini handheld inkjet printer.',
    specs: ['Capacity: 60 pouch per min', 'Material: FIBER'],
    price: '\u20B9 12,000',
    note: 'On request',
  },
  {
    id: 'f580-ind',
    model: '150 m/min F580 Industrial',
    category: 'cij',
    image: '/f580-industrial.png',
    desc: 'Industrial version of F 580 with higher print speed.',
    specs: ['Max Print Speed: 150 m/min', 'Model: F 580'],
    price: '\u20B9 2,50,000',
    note: 'On request',
  },
  {
    id: 'nt160-ind',
    model: '12.7mm NT160 Industrial',
    category: 'cij',
    image: '/nt160-industrial.png',
    desc: 'Industrial version of NT 160 with reduced height.',
    specs: ['Max Print Height: 12.7mm', 'Model: NT 160'],
    price: '\u20B9 1,00,000',
    note: 'On request',
  },
  // ---- Thermal Inkjet Printers (thermal) ----
  {
    id: 'nt160',
    model: 'NT 160',
    category: 'thermal',
    image: '/nt160.png',
    desc: 'Catridge Capacity of 47ML and printing accuracy 150dpi, 300dpi and 600dpi with the printing distance of 2-5mm.',
    specs: ['Catridge Capacity: 47ML', 'Print Distance: 2-5mm'],
    price: '\u20B9 On Request',
    note: 'Ex-Works',
  },
  {
    id: 'nt170',
    model: 'NT 170',
    category: 'thermal',
    image: '/nt170.png',
    desc: 'Catridge Capacity of 55ML and printing accuracy 150dpi, 300dpi and 600dpi with the printing distance of 2-5mm with a 40m/min printing Speed.',
    specs: ['Catridge Capacity: 55ML', 'Printing Speed: 40m/min'],
    price: '\u20B9 On Request',
    note: 'Ex-Works',
  },
  {
    id: 'nt1000',
    model: 'NT 1000+',
    category: 'thermal',
    image: '/nt1000.png',
    desc: 'The most reliable thermal inkjet printer having capability of 4 heads, GS1 QR code, 600DPI, RS 232 connectivity, can print any window font, can print logo in JPG, PNG and web as well.',
    specs: ['Heads: 4', 'Connectivity: RS 232'],
    price: '\u20B9 75,000',
    note: 'On request',
  },
  {
    id: 'nt180',
    model: 'NT 180 (25mm)',
    category: 'thermal',
    image: '/nt180-25mm.png',
    desc: 'Thermal inkjet printer with 5 inch display.',
    specs: ['Display: 5INCH', 'Ink Colours: BLACK, RED, YELLOW, CYAN etc.'],
    price: '\u20B9 80,000',
    note: 'On request',
  },
  {
    id: 'nt170-print',
    model: '58mm NT 170 Thermal Inkjet Printing Machine',
    category: 'thermal',
    image: '/nt170-printing.png',
    desc: 'Thermal inkjet printing machine for 58mm print height.',
    specs: ['Max Print Height: 58mm'],
    price: '\u20B9 50,000',
    note: 'On request',
  },
  {
    id: 'nt1050',
    model: 'NT 1050',
    category: 'thermal',
    image: '/nt1050.png',
    desc: 'Thermal inkjet printer with message length up to 2000 characters.',
    specs: ['Max Print Height: 12.7mm'],
    price: '\u20B9 35,000',
    note: 'On request',
  },
  {
    id: 't110m',
    model: '406m/Min T110M Thermal Printing Machine',
    category: 'thermal',
    image: '/t110m.png',
    desc: 'Thermal printing machine with max speed 406 m/min.',
    specs: ['Capacity: 406 m/min', 'Interfaces: USB, RS 232'],
    price: '\u20B9 38,000',
    note: 'On request',
  },
  {
    id: 'nilkamal',
    model: '320m/min Nilkamal Automatic Printing Machine',
    category: 'thermal',
    image: '/nilkamal-320mmin.png',
    desc: 'Nilkamal based automatic printing machine.',
    specs: ['Max Print Speed: 320m/min', 'Color: Black'],
    price: '\u20B9 1,70,000',
    note: 'On request',
  },
  // ---- Handheld Inkjet Printers (handheld) ----
  {
    id: 'nt650e',
    model: 'HANDHELD PRINTER NT650e',
    category: 'handheld',
    image: '/nt650e.png',
    desc: 'Most popular handheld inkjet printer - can print any language and any format, 600 dpi, unlimited print length, up to 10 hour battery backup.',
    specs: ['Capacity: 40 pouch per min', 'Material: MS'],
    price: '\u20B9 18,000',
    note: 'On request',
  },
  {
    id: 'nt750',
    model: 'Handheld Printer NT750',
    category: 'handheld',
    image: '/nt750.png',
    desc: 'Handheld inkjet printer with black ink.',
    specs: ['Capacity: 30 pouch per min', 'Ink Type: Black', 'Material: FIBER'],
    price: '\u20B9 12,000',
    note: 'On request',
  },
  {
    id: 'nt630',
    model: 'Metal Body Handheld Printer NT630',
    category: 'handheld',
    image: '/nt630-metal.png',
    desc: 'Metal body handheld inkjet printer - can print any language and format, 600 dpi, unlimited print length, up to 10 hour battery backup.',
    specs: ['Capacity: 30 pouch per min', 'Material: MS'],
    price: '\u20B9 12,000',
    note: 'On request',
  },
  {
    id: 'handheld-50mm',
    model: 'Handheld Inkjet Printer 50MM',
    category: 'handheld',
    image: '/handheld-50mm.png',
    desc: '50mm print height with 10 lines - supports all lounges and real fonts and all image formats.',
    specs: ['Max Print Height: 25mm', 'Capacity: 60 pouch per min'],
    price: '\u20B9 45,000',
    note: 'On request',
  },
  {
    id: 'mini-handheld-2',
    model: 'Mini Handheld Inkjet Printer (NT MINI)',
    category: 'handheld',
    image: '/mini-handheld.png',
    desc: 'Compact mini handheld inkjet printer.',
    specs: ['Capacity: 60 pouch per min', 'Material: FIBER'],
    price: '\u20B9 12,000',
    note: 'On request',
  },
  {
    id: 'tij-180',
    model: 'Online Tij Nt180',
    category: 'handheld',
    image: '/tij-180.png',
    desc: 'Online Tij with 50-60 Hz rated frequency and multiple ink colours.',
    specs: ['Rating Frequency: 50-60 Hz', 'Ink Colours: BLACK, RED, YELLOW, CYAN etc.'],
    price: '\u20B9 55,000',
    note: 'On request',
  },
  {
    id: 'tij-150',
    model: 'Online Tij Nt150',
    category: 'handheld',
    image: '/tij-150.png',
    desc: 'Online Tij with CIJ technology.',
    specs: ['Printing Technology: CIJ', 'Automation Grade: Automatic', 'Material: MS'],
    price: '\u20B9 50,000',
    note: 'On request',
  },
  {
    id: 'ct710',
    model: '12.7mm CT 710 Pro Thermal Inkjet Coding Machine',
    category: 'handheld',
    image: '/ct710.png',
    desc: 'Coding machine with 12.7mm max print height.',
    specs: ['Max Print Height: 12.7mm', 'Capacity: 120 m/min'],
    price: '\u20B9 55,000',
    note: 'On request',
  },
  {
    id: 'mini-inkjet',
    model: '25mm Mini Inkjet Printer',
    category: 'handheld',
    image: '/mini-inkjet.png',
    desc: 'Mini inkjet printer - water based, color.',
    specs: ['Ink Type: Water Based', 'Print Color: Color', 'Max Print Height: 25mm'],
    price: '\u20B9 12,000',
    note: 'On request',
  },
  // ---- Packaging Machines (packaging) ----
  {
    id: 'band-sealer',
    model: 'Band Sealer',
    category: 'packaging',
    image: '/band-sealer.png',
    desc: 'Band Sealer Packaging Machine is having a running time of max 17 hours (Non Stop) and sealing speed 0 - 20m/min.',
    specs: ['Running Time: max 17 hours', 'Sealing Speed: 0 - 20m/min'],
    price: '\u20B9 On Request',
    note: 'Ex-Works',
  },
  {
    id: 'fr-110',
    model: '25 Kg FR 110 Semi Automatic Vertical Continuous Band Sealer',
    category: 'packaging',
    image: '/fr-110.png',
    desc: 'Semi automatic vertical continuous band sealer.',
    specs: ['Automation Grade: Semi-Automatic', 'Max Loading Capacity: 25 Kg', 'Max Pouch Load: 1 to 5 kg'],
    price: '\u20B9 75,000',
    note: 'On request',
  },
  // ---- Batch Coding & Conveyors (coding) ----
  {
    id: 'ss-conveyor',
    model: 'SS Batch Coding Conveyor',
    category: 'coding',
    image: '/ss-conveyor.png',
    desc: 'Batch coding conveyor made of stainless steel.',
    specs: ['Material: SS', 'Power: 24 V', 'Speed: 80m/m'],
    price: '\u20B9 25,000',
    note: 'On request',
  },
  {
    id: 'ms-conveyor',
    model: 'MS Batch Coding Conveyor',
    category: 'coding',
    image: '/ms-conveyor.png',
    desc: 'Batch coding conveyor made of mild steel.',
    specs: ['Automation Grade: Automatic', 'Belt Width: 1X4FT', 'Material: MS'],
    price: '\u20B9 30,000',
    note: 'On request',
  },
  // ---- Laser Marking Machines (laser) ----
  {
    id: 'stationary-laser',
    model: 'Stationary Laser System (Fiber)',
    category: 'laser',
    image: '/stationary-laser.png',
    desc: 'Niyatech Laser System Stationary Fiber is having a marking speed of 7000mm/s and Laser type is Fiber.',
    specs: ['Marking Speed: 7000mm/s', 'Laser Type: Fiber'],
    price: '\u20B9 On Request',
    note: 'Ex-Works',
  },
];

// Product sections shown on the Products page (order + copy from products.html).
export const PRODUCT_GROUPS = [
  {
    id: 'cij',
    title: 'Continuous Inkjet Printers',
    text: 'Simple unipart ink systems with modular design and plug & play serviceability.',
    cols: 3,
    tint: false,
  },
  {
    id: 'thermal',
    title: 'Thermal Inkjet Printers',
    text: 'Catridge capacity, printing accuracy and connectivity options.',
    cols: 3,
    tint: true,
  },
  {
    id: 'handheld',
    title: 'Handheld Inkjet Printers',
    text: 'Portable printers for labels, cartons, pouches and more.',
    cols: 3,
    tint: false,
  },
  {
    id: 'packaging',
    title: 'Packaging Machines',
    text: 'Band sealing and continuous band sealing for packaging lines.',
    cols: 2,
    tint: true,
  },
  {
    id: 'coding',
    title: 'Batch Coding & Conveyors',
    text: 'Online Tij printers, coding machines and batch coding conveyors.',
    cols: 2,
    tint: false,
  },
  {
    id: 'laser',
    title: 'Laser Marking Machines',
    text: 'Fiber laser systems for permanent marking and coding.',
    cols: 2,
    tint: true,
  },
];

// Gallery images (same images + alt text as gallery.html), grouped by category
// so the gallery page can filter them. 'featured' = the wide banner shots.
export const GALLERY_IMAGES = [
  { src: '/slider-1.png', alt: 'Machine 1', category: 'featured' },
  { src: '/slider-2.png', alt: 'Machine 2', category: 'featured' },
  { src: '/slider-3.png', alt: 'Machine 3', category: 'featured' },
  { src: '/slider-4.png', alt: 'Machine 4', category: 'featured' },
  { src: '/f580.png', alt: 'F 580', category: 'cij' },
  { src: '/f540-cij.png', alt: 'F 540 CIJ', category: 'cij' },
  { src: '/f560-cij.png', alt: 'F 560 CIJ', category: 'cij' },
  { src: '/f580pi-white-ink.png', alt: 'F 580pi White Ink', category: 'cij' },
  { src: '/mini-handheld.png', alt: 'Mini Handheld', category: 'handheld' },
  { src: '/f580-industrial.png', alt: '150 m/min F580 Industrial', category: 'cij' },
  { src: '/nt160.png', alt: 'NT 160', category: 'thermal' },
  { src: '/nt170.png', alt: 'NT 170', category: 'thermal' },
  { src: '/nt1000.png', alt: 'NT 1000+', category: 'thermal' },
  { src: '/nt180-25mm.png', alt: 'NT 180 25mm', category: 'thermal' },
  { src: '/nt170-printing.png', alt: '58mm NT 170', category: 'thermal' },
  { src: '/nt1050.png', alt: 'NT 1050', category: 'thermal' },
  { src: '/t110m.png', alt: 'T110M', category: 'thermal' },
  { src: '/nilkamal-320mmin.png', alt: '320m/min Nilkamal', category: 'thermal' },
  { src: '/nt650e.png', alt: 'NT650e', category: 'handheld' },
  { src: '/nt750.png', alt: 'NT750', category: 'handheld' },
  { src: '/nt630-metal.png', alt: 'NT630 Metal Body', category: 'handheld' },
  { src: '/handheld-50mm.png', alt: '50MM', category: 'handheld' },
  { src: '/tij-180.png', alt: 'Online Tij Nt180', category: 'handheld' },
  { src: '/tij-150.png', alt: 'Online Tij Nt150', category: 'handheld' },
  { src: '/ct710.png', alt: 'CT 710 Pro', category: 'handheld' },
  { src: '/mini-inkjet.png', alt: '25mm Mini', category: 'handheld' },
  { src: '/band-sealer.png', alt: 'Band Sealer', category: 'packaging' },
  { src: '/fr-110.png', alt: '25 Kg FR 110', category: 'packaging' },
  { src: '/ss-conveyor.png', alt: 'SS Batch Coding Conveyor', category: 'coding' },
  { src: '/ms-conveyor.png', alt: 'MS Batch Coding Conveyor', category: 'coding' },
  { src: '/stationary-laser.png', alt: 'Stationary Laser System', category: 'laser' },
];

// Filter chips for the gallery page (ids match the gallery categories above).
export const GALLERY_FILTERS = [
  { id: 'all', label: 'All Photos' },
  { id: 'featured', label: 'Highlights' },
  { id: 'cij', label: 'Continuous Inkjet' },
  { id: 'thermal', label: 'Thermal Inkjet' },
  { id: 'handheld', label: 'Handheld Inkjet' },
  { id: 'packaging', label: 'Packaging Machines' },
  { id: 'coding', label: 'Batch Coding & Conveyors' },
  { id: 'laser', label: 'Laser Marking' },
];

// Short badge text shown on each gallery photo.
export const GALLERY_TAGS = {
  featured: 'Highlight',
  cij: 'CIJ Printer',
  thermal: 'TIJ Printer',
  handheld: 'Handheld',
  packaging: 'Packaging',
  coding: 'Conveyor',
  laser: 'Laser',
};

// Helpers
export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const productsByGroup = (groupId) => PRODUCTS.filter((p) => p.category === groupId);

// A short, hand-picked gallery teaser for the home page (one machine per category).
export const GALLERY_TEASER = [
  '/f580.png',
  '/nt1000.png',
  '/nt650e.png',
  '/band-sealer.png',
  '/ss-conveyor.png',
  '/stationary-laser.png',
]
  .map((src) => GALLERY_IMAGES.find((g) => g.src === src))
  .filter(Boolean);

export const MARKETPLACES = [
  {
    name: 'IndiaMART',
    icon: '🌐',
    text: 'Verified supplier listing for Niyatech Engineers Pvt Ltd in Ghaziabad, Delhi.',
    href: 'https://www.indiamart.com/',
  },
  {
    name: 'Aajjo Store',
    icon: '🌐',
    text: 'Product catalogue with prices for our inkjet, coding and packaging machines.',
    href: 'https://www.aajjo.com/store/niyatech-engineers',
  },
  {
    name: 'TradeIndia',
    icon: '🌐',
    text: 'Company listed for procurement and supplier discovery.',
    href: 'https://www.tradeindia.com/',
  },
];
