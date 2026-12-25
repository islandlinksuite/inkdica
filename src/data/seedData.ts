export const WHATSAPP_NUMBER = '18682746533';

export const OFFICIAL_LOGO_SRC = '/assets/aistudio/1000657881_c3be331a.jpg';
export const HERO_BANNER_SRC = '/assets/aistudio/INKdica_Trinidad_Business_Banner_fd37759d.png';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type ShowcaseModuleId =
  | 'dashboard'
  | 'customers'
  | 'orders'
  | 'analytics'
  | 'settings'
  | 'support';

export interface ShowcaseModule {
  id: ShowcaseModuleId;
  label: string;
  headline: string;
  summary: string;
  metrics: { label: string; value: string; delta: string }[];
  items: { title: string; meta: string; status: string }[];
}

export const SHOWCASE_MODULES: ShowcaseModule[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    headline: 'Your entire business at a glance',
    summary:
      'Open one browser link on phone or laptop to review daily sales, active orders, and Vtopia loyalty activity with no app download required.',
    metrics: [
      { label: 'Orders today', value: '28', delta: 'Live queue' },
      { label: 'Daily revenue', value: 'TT$4,820', delta: 'Updated now' },
      { label: 'Returning buyers', value: '64%', delta: 'Vtopia linked' },
    ],
    items: [
      { title: 'Walk-in & online pickup queue', meta: 'POS + Web · Synced', status: 'Active' },
      { title: 'Weekend promo banner live', meta: 'Storefront · 40% intro', status: 'Published' },
      { title: 'Customer WhatsApp alerts', meta: 'Order updates · Instant', status: 'Ready' },
    ],
  },
  {
    id: 'customers',
    label: 'Customers',
    headline: 'Know your regulars and reward loyalty',
    summary:
      'Track contact details, order history, and Vtopia reward balances in one clean directory designed for repeat Trinidad customers.',
    metrics: [
      { label: 'Saved profiles', value: '412', delta: 'Verified' },
      { label: 'Repeat rate', value: '64%', delta: '30-day window' },
      { label: 'Loyalty members', value: '189', delta: 'Vtopia synced' },
    ],
    items: [
      { title: 'Repeat customer directory', meta: 'Name · Phone · Last order', status: 'Organized' },
      { title: 'One-tap WhatsApp follow-up', meta: 'Receipts & promos', status: 'Enabled' },
      { title: 'Shared Vtopia rewards profile', meta: 'Cross-business points', status: 'Connected' },
    ],
  },
  {
    id: 'orders',
    label: 'Orders',
    headline: 'Fast browser ordering and fulfillment',
    summary:
      'Customers place pickup or delivery orders straight from mobile or desktop without signing into an app store.',
    metrics: [
      { label: 'Pending pickup', value: '9', delta: 'Ready soon' },
      { label: 'Out for delivery', value: '6', delta: 'Tracked' },
      { label: 'Fulfilled today', value: '13', delta: 'Completed' },
    ],
    items: [
      { title: 'Order #1042 · Port of Spain pickup', meta: '3 items · TT$245', status: 'Ready' },
      { title: 'Order #1043 · Chaguanas delivery', meta: '2 items · TT$180', status: 'Packing' },
      { title: 'Order #1044 · San Fernando pickup', meta: '5 items · TT$510', status: 'Confirmed' },
    ],
  },
  {
    id: 'analytics',
    label: 'Analytics',
    headline: 'Clear numbers that guide daily decisions',
    summary:
      'See which products sell fastest, your peak order hours, and weekly TTD revenue trends without wrestling with spreadsheets.',
    metrics: [
      { label: 'Top seller share', value: '38%', delta: 'This week' },
      { label: 'Peak window', value: '12–2 PM', delta: 'Lunch rush' },
      { label: 'Weekly growth', value: '+22%', delta: 'vs last week' },
    ],
    items: [
      { title: 'Best-selling product categories', meta: 'Ranked by revenue & units', status: 'Updated' },
      { title: 'Channel mix: Web vs Walk-in', meta: 'Browser links lead growth', status: 'Tracked' },
      { title: 'TTD sales summary export', meta: 'Weekly accounting view', status: 'Available' },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    headline: 'Tailored around your exact workflow',
    summary:
      'Configure opening hours, delivery zones across Trinidad & Tobago, payment options, and brand colors from a simple admin screen.',
    metrics: [
      { label: 'Service zones', value: '4', delta: 'Island-wide' },
      { label: 'Payment options', value: '3', delta: 'Cash / LINX / Bank' },
      { label: 'Store hours', value: '6 days', delta: 'Editable' },
    ],
    items: [
      { title: 'Brand logo & color palette', meta: 'Custom web app identity', status: 'Applied' },
      { title: 'Pickup & delivery zone pricing', meta: 'North · Central · South', status: 'Active' },
      { title: 'Staff roles & access control', meta: 'Owner & team accounts', status: 'Protected' },
    ],
  },
  {
    id: 'support',
    label: 'Support',
    headline: 'Local onboarding and direct WhatsApp help',
    summary:
      'Get direct assistance from the INKdica team for menu updates, feature requests, and Vtopia integration anytime you need it.',
    metrics: [
      { label: 'Support channel', value: 'WhatsApp', delta: 'Direct line' },
      { label: 'Region', value: 'T&T', delta: 'Local team' },
      { label: 'Intro discount', value: '40% OFF', delta: 'Limited offer' },
    ],
    items: [
      { title: 'Fast onboarding checklist', meta: 'Menu, catalog & branding', status: 'Included' },
      { title: 'Direct WhatsApp technical support', meta: '+1 (868) 274-6533', status: 'Online' },
      { title: 'Vtopia Ecosystem setup help', meta: 'Loyalty & visibility sync', status: 'Included' },
    ],
  },
];

