import type { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    name: 'BAGALBUA TEAM OG TEE',
    description: 'Heavyweight 240 GSM combed cotton oversized streetwear tee featuring signature TEAM OG front typography and distressed drop artwork.',
    design_story: 'Inspired by raw street fashion and minimalist typography. Crafted from pre-shrunk organic jersey with double-stitched reinforced collar ribbing.',
    price_inr: 1899,
    images: [
      '/products/1/front_black.png',
      '/products/1/back_black.png',
      '/products/1/front_white.png',
      '/products/1/back_white.png',
      '/products/1/design.png'
    ],
    is_limited: true,
    stock_count: 42,
    edition_tier: 'TEAM OG',
    team: 'TEAM OG',
    materials: '240 GSM 100% Combed Organic Cotton',
    fit: 'Oversized Boxy Fit',
    variants: [
      { id: 'v1-s', product_id: '11111111-1111-1111-1111-111111111111', size: 'S', color: 'Obsidian Black', sku: 'BG1-BLK-S', stock_count: 8 },
      { id: 'v1-m', product_id: '11111111-1111-1111-1111-111111111111', size: 'M', color: 'Obsidian Black', sku: 'BG1-BLK-M', stock_count: 12 },
      { id: 'v1-l', product_id: '11111111-1111-1111-1111-111111111111', size: 'L', color: 'Obsidian Black', sku: 'BG1-BLK-L', stock_count: 10 },
      { id: 'v1-xl', product_id: '11111111-1111-1111-1111-111111111111', size: 'XL', color: 'Obsidian Black', sku: 'BG1-BLK-XL', stock_count: 7 },
      { id: 'v1-xxl', product_id: '11111111-1111-1111-1111-111111111111', size: 'XXL', color: 'Obsidian Black', sku: 'BG1-BLK-XXL', stock_count: 5 },
    ]
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    name: 'BAGALBUA TEAM PANJA TEE',
    description: 'Boxy fit streetwear tee with signature TEAM PANJA emblem and distressed back graphic print on bio-washed cotton.',
    design_story: 'Represents modern brutalist architecture distilled into high-fashion drop culture. Engineered for long-lasting neck ribbing structure.',
    price_inr: 1499,
    images: [
      '/products/2/front_black.png',
      '/products/2/back_black.png',
      '/products/2/front_white.png',
      '/products/2/back_white.png',
      '/products/2/design.png'
    ],
    is_limited: true,
    stock_count: 18,
    edition_tier: 'TEAM PANJA',
    team: 'TEAM PANJA',
    materials: '180 GSM Bio-Washed Ring-Spun Cotton',
    fit: 'Standard Relic Fit',
    variants: [
      { id: 'v2-s', product_id: '22222222-2222-2222-2222-222222222222', size: 'S', color: 'Pitch Black', sku: 'BG2-BLK-S', stock_count: 3 },
      { id: 'v2-m', product_id: '22222222-2222-2222-2222-222222222222', size: 'M', color: 'Pitch Black', sku: 'BG2-BLK-M', stock_count: 5 },
      { id: 'v2-l', product_id: '22222222-2222-2222-2222-222222222222', size: 'L', color: 'Pitch Black', sku: 'BG2-BLK-L', stock_count: 6 },
      { id: 'v2-xl', product_id: '22222222-2222-2222-2222-222222222222', size: 'XL', color: 'Pitch Black', sku: 'BG2-BLK-XL', stock_count: 4 },
      { id: 'v2-xxl', product_id: '22222222-2222-2222-2222-222222222222', size: 'XXL', color: 'Pitch Black', sku: 'BG2-BLK-XXL', stock_count: 0 },
    ]
  },
  {
    id: '33333333-3333-3333-3333-333333333333',
    name: 'BAGALBUA TEAM PK TEE',
    description: 'Ultra-limited collector edition drop tee packaged in a vacuum-sealed matte box with numbered TEAM PK drop authenticity certificate.',
    design_story: 'The crown jewel of Drop 01. 260 GSM heavy French terry jersey with high-density rubberized studio branding across the chest.',
    price_inr: 2499,
    images: [
      '/products/3/mockup_1.png',
      '/products/3/mockup_2.png',
      '/products/3/mockup_3.png',
      '/products/3/mockup_4.png',
      '/products/3/design.png'
    ],
    is_limited: true,
    stock_count: 7,
    edition_tier: 'TEAM PK',
    team: 'TEAM PK',
    materials: '260 GSM Heavy French Terry Cotton',
    fit: 'Ultra Heavyweight Boxy Fit',
    variants: [
      { id: 'v3-s', product_id: '33333333-3333-3333-3333-333333333333', size: 'S', color: 'Deep Obsidian', sku: 'BG3-OBS-S', stock_count: 1 },
      { id: 'v3-m', product_id: '33333333-3333-3333-3333-333333333333', size: 'M', color: 'Deep Obsidian', sku: 'BG3-OBS-M', stock_count: 2 },
      { id: 'v3-l', product_id: '33333333-3333-3333-3333-333333333333', size: 'L', color: 'Deep Obsidian', sku: 'BG3-OBS-L', stock_count: 2 },
      { id: 'v3-xl', product_id: '33333333-3333-3333-3333-333333333333', size: 'XL', color: 'Deep Obsidian', sku: 'BG3-OBS-XL', stock_count: 1 },
      { id: 'v3-xxl', product_id: '33333333-3333-3333-3333-333333333333', size: 'XXL', color: 'Deep Obsidian', sku: 'BG3-OBS-XXL', stock_count: 1 },
    ]
  }
];

export const LOOKBOOK_ITEMS = [
  { id: 'lb1', image: '/products/1/front_black.png', title: 'TEAM OG', subtitle: 'Yahweh Front Graphic' },
  { id: 'lb2', image: '/products/1/back_black.png', title: 'TEAM OG BACK', subtitle: 'High Density Screenprint' },
  { id: 'lb3', image: '/products/2/front_black.png', title: 'TEAM PANJA', subtitle: 'Obsidian Black Drop' },
  { id: 'lb4', image: '/products/2/back_white.png', title: 'TEAM PANJA WHITE', subtitle: 'Analog CRT Distortion' },
  { id: 'lb5', image: '/products/3/mockup_1.png', title: 'TEAM PK', subtitle: 'Heavyweight French Terry' },
  { id: 'lb6', image: '/products/3/mockup_2.png', title: 'TEAM PK ARCHIVE', subtitle: 'Numbered Box Packaging' }
];

export const SOCIAL_PROOF_ITEMS = [
  {
    id: 'sp1',
    name: 'Rohan V.',
    role: 'Verified Collector',
    handle: '@rohan.raw',
    quote: 'The 240 GSM weight on the Team OG Tee is unreal. Feels like armor. Easily the best drop of 2026.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp2',
    name: 'Aanya K.',
    role: 'Fashion Stylist',
    handle: '@aanya_styles',
    quote: 'The print detail and heavyweight collar on Team PK is flawless. Highly recommended.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp3',
    name: 'Vikram S.',
    role: 'Streetwear Critic',
    handle: '@vikram_fits',
    quote: 'Fast 4-day shipping to Mumbai. Heavy fabric, clean drop shoulders, zero neck stretching after washing.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
  }
];
