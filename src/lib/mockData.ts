import type { Product, ProductVariant, SizeOption } from '../types';

const createVariants = (productId: string, prefix: string): ProductVariant[] => {
  const sizes: SizeOption[] = ['S', 'M', 'L', 'XL', 'XXL'];
  return sizes.map((size, index) => ({
    id: `${prefix}-${size.toLowerCase()}`,
    product_id: productId,
    size,
    color: 'BLACK',
    sku: `${prefix.toUpperCase()}-${size}`,
    stock_count: 5 + ((index * 3) % 10)
  }));
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    name: 'Panja x Manlni evadra aapedi',
    description: 'Heavyweight 240 GSM combed cotton oversized streetwear tee featuring signature front typography and distressed artwork.',
    design_story: 'Inspired by raw street fashion and minimalist typography. Crafted from pre-shrunk organic jersey with double-stitched reinforced collar ribbing.',
    price_inr: 599,
    original_price_inr: 799,
    images: [
      '/products/1/mockup/des1mock_black_back.png',
      '/products/1/mockup/des1mock_black.png',
      '/products/1/mockup/des1mock_black_white.png',
      '/products/1/mockup/des1mock_white.png'
    ],
    is_limited: false,
    stock_count: 42,
    edition_tier: 'Standard',
    materials: '240 GSM 100% Combed Organic Cotton',
    fit: 'Oversized Boxy Fit',
    variants: createVariants('11111111-1111-1111-1111-111111111111', 'bg1')
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    name: 'OG comic theme',
    description: 'Boxy fit streetwear tee with signature emblem and distressed back graphic print on bio-washed cotton.',
    design_story: 'Represents modern brutalist architecture distilled into high-fashion drop culture. Engineered for long-lasting neck ribbing structure.',
    price_inr: 599,
    original_price_inr: 799,
    images: [
      '/products/2/mockups/des2mock_black_back.png',
      '/products/2/mockups/des2mock_black.png',
      '/products/2/mockups/des2mock_white_back.png',
      '/products/2/mockups/des2mock_white.png'
    ],
    is_limited: false,
    stock_count: 18,
    edition_tier: 'Standard',
    materials: '180 GSM Bio-Washed Ring-Spun Cotton',
    fit: 'Standard Relic Fit',
    variants: createVariants('22222222-2222-2222-2222-222222222222', 'bg2')
  },
  {
    id: '33333333-3333-3333-3333-333333333333',
    name: 'Bagulbua classic #1 , Ojas swag',
    description: 'Ultra-limited collector edition drop tee packaged in a vacuum-sealed matte box with numbered drop authenticity certificate.',
    design_story: 'The crown jewel of Drop 01. 260 GSM heavy French terry jersey with high-density rubberized studio branding across the chest.',
    price_inr: 699,
    original_price_inr: 899,
    images: [
      '/products/3/mockups/des3mock_blackbackv1.png',
      '/products/3/mockups/des3mock_blackfrontv1.png',
      '/products/3/mockups/des3mock_blackbackv2.png',
      '/products/3/mockups/des3mock_blackfrontv2.png',
      '/products/3/mockups/des3mock_whitebackv3.png',
      '/products/3/mockups/des3mock_whitefrontv3.png',
      '/products/3/mockups/des3mock_whitebackv4.png',
      '/products/3/mockups/des3mock_whitefrontv4.png'
    ],
    is_limited: true,
    stock_count: 7,
    edition_tier: 'BAGALBUA CLASSIC',
    team: 'BAGALBUA CLASSIC',
    materials: '260 GSM Heavy French Terry Cotton',
    fit: 'Ultra Heavyweight Boxy Fit',
    variants: createVariants('33333333-3333-3333-3333-333333333333', 'bg3')
  },
  {
    id: '44444444-4444-4444-4444-444444444444',
    name: 'Made in Andhra',
    description: 'Minimalist dark aesthetic tee with monochromatic geometric graphic and custom engraved metal hem tag.',
    design_story: 'Represents modern brutalist architecture distilled into high-fashion drop culture with stark graphic accents.',
    price_inr: 599,
    original_price_inr: 799,
    images: [
      '/products/4/mockups/des4mock_black.png',
      '/products/4/mockups/des4mock_white.png'
    ],
    is_limited: false,
    stock_count: 25,
    edition_tier: 'Standard',
    materials: '220 GSM Organic Cotton',
    fit: 'Relaxed Boxy Fit',
    variants: createVariants('44444444-4444-4444-4444-444444444444', 'bg4')
  },
  {
    id: '55555555-5555-5555-5555-555555555555',
    name: "Bagulbua classic #2 , OG's katana wrath",
    description: 'Vintage washed pitch black tee with subtle faded typography and front drop emblem on bio-washed cotton.',
    design_story: 'Inspired by archived tactical garments. Hand-treated vintage wash ensures no two garments are identical.',
    price_inr: 699,
    original_price_inr: 899,
    images: [
      '/products/5/mockups/des5mock_black.png',
      '/products/5/mockups/des5mock_frontblack.png',
      '/products/5/mockups/des5mock_white.png',
      '/products/5/mockups/des5mock_frontwhite.png'
    ],
    is_limited: true,
    stock_count: 35,
    edition_tier: 'BAGALBUA CLASSIC',
    team: 'BAGALBUA CLASSIC',
    materials: '200 GSM Acid-Washed Cotton',
    fit: 'Streetwear Drop Fit',
    variants: createVariants('55555555-5555-5555-5555-555555555555', 'bg5')
  },
  {
    id: '66666666-6666-6666-6666-666666666666',
    name: 'Kushi x Manalni evadra aapedi',
    description: 'Collector item drop tee with heavy rubberized studio branding and contrast silhouette graphics.',
    design_story: 'Engineered for durability and stealth aesthetics. Features high-density chest badge and reinforced seams.',
    price_inr: 599,
    original_price_inr: 799,
    images: [
      '/products/6/mockups/des6mock_black.png',
      '/products/6/mockups/des6mock_white.png'
    ],
    is_limited: false,
    stock_count: 12,
    edition_tier: 'Standard',
    materials: '240 GSM Heavyweight Jersey',
    fit: 'Oversized Boxy Fit',
    variants: createVariants('66666666-6666-6666-6666-666666666666', 'bg6')
  },
  {
    id: '77777777-7777-7777-7777-777777777777',
    name: "Pk's in built SWAG",
    description: 'Cyberpunk drift movement edition tee featuring bold minimalist typography and raw drop shoulders.',
    design_story: 'Inspired by Tokyo midnight drift culture. Designed with anti-shrink silicon finish and double-stitched collar.',
    price_inr: 599,
    original_price_inr: 799,
    images: [
      '/products/7/mockups/des7mock_black.png',
      '/products/7/mockups/des7mock_white.png'
    ],
    is_limited: false,
    stock_count: 20,
    edition_tier: 'Standard',
    materials: '220 GSM Premium Combed Cotton',
    fit: 'Drop Shoulder Boxy Fit',
    variants: createVariants('77777777-7777-7777-7777-777777777777', 'bg7')
  },
  {
    id: '88888888-8888-8888-8888-888888888888',
    name: 'Panja x Hungry Cheetah',
    description: 'Distorted botanical concept graphic print on bio-washed heavy cotton tee.',
    design_story: 'A metaphor for organic art emerging from TV static. High-precision silk screenprint on pre-shrunk cotton.',
    price_inr: 599,
    original_price_inr: 799,
    images: [
      '/products/8/mockups/des8mock_black.png',
      '/products/8/mockups/des8mock_white.png'
    ],
    is_limited: false,
    stock_count: 15,
    edition_tier: 'Standard',
    materials: '200 GSM Bio-Washed Cotton',
    fit: 'Standard Relic Fit',
    variants: createVariants('88888888-8888-8888-8888-888888888888', 'bg8')
  },
  {
    id: '99999999-9999-9999-9999-999999999999',
    name: 'Power Star Typography',
    description: 'Japanese low-light cyberpunk inspired streetwear tee with high-density puff print artwork.',
    design_story: 'Celebrating dark alley aesthetics and digital ronin culture. Heavy French terry finish.',
    price_inr: 599,
    original_price_inr: 799,
    images: [
      '/products/9/mockups/des9mock_black.png',
      '/products/9/mockups/des9mock_white.png'
    ],
    is_limited: false,
    stock_count: 9,
    edition_tier: 'Standard',
    materials: '260 GSM French Terry Cotton',
    fit: 'Ultra Boxy Oversized Fit',
    variants: createVariants('99999999-9999-9999-9999-999999999999', 'bg9')
  },
  {
    id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    name: 'Dragon theme x Orochi Genshin',
    description: 'Signature APEX graphic tee featuring high-contrast typography print and distressed drop shoulder layout.',
    design_story: 'Designed as a statement piece for the APEX release series. Premium bio-washed jersey with reinforced neck ribbing.',
    price_inr: 599,
    original_price_inr: 799,
    images: [
      '/products/10/mockups/des8mock_black.png',
      '/products/10/mockups/des8mock_frontblack.png',
      '/products/10/mockups/des8mock_white.png',
      '/products/10/mockups/des8mock_frontwhite.png'
    ],
    is_limited: false,
    stock_count: 22,
    edition_tier: 'Standard',
    materials: '240 GSM Combed Cotton',
    fit: 'Oversized Fit',
    variants: createVariants('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bg10')
  },
  {
    id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    name: 'Bagulbua classic #3 , POWER STAR ARCHIVE',
    description: 'Limited archive series tee with front chest emblem and bold back graphic print.',
    design_story: 'The final garment of Drop 01. Distressed heritage graphics printed on heavy bio-washed cotton.',
    price_inr: 699,
    original_price_inr: 899,
    images: [
      '/products/11/mockups/des11mock_backblack.png',
      '/products/11/mockups/des11mock_frontblack.png',
      '/products/11/mockups/des11mock_backwhite.png',
      '/products/11/mockups/des11mock_frontwhite.png'
    ],
    is_limited: true,
    stock_count: 5,
    edition_tier: 'BAGALBUA CLASSIC',
    team: 'BAGALBUA CLASSIC',
    materials: '260 GSM Heavy Organic Cotton',
    fit: 'Ultra Boxy Fit',
    variants: createVariants('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'bg11')
  }
];

export const LOOKBOOK_ITEMS = [
  { id: 'lb1', image: '/products/1/mockup/des1mock_black.png', title: 'TEAM OG BLACK', subtitle: 'Yahweh Front Graphic' },
  { id: 'lb2', image: '/products/1/mockup/des1mock_white.png', title: 'TEAM OG WHITE', subtitle: 'Pristine White Edition' },
  { id: 'lb3', image: '/products/2/mockups/des2mock_black.png', title: 'TEAM PANJA BLACK', subtitle: 'Obsidian Black Drop' },
  { id: 'lb4', image: '/products/2/mockups/des2mock_white.png', title: 'TEAM PANJA WHITE', subtitle: 'Pristine White Edition' },
  { id: 'lb5', image: '/products/3/mockups/des3mock_blackfrontv1.png', title: 'TEAM PK BLACK', subtitle: 'Heavyweight French Terry' },
  { id: 'lb6', image: '/products/3/mockups/des3mock_whitefrontv3.png', title: 'TEAM PK WHITE', subtitle: 'Pristine White Edition' },
  { id: 'lb7', image: '/products/4/mockups/des4mock_black.png', title: 'VORTEX MONOLITH', subtitle: 'Brutalist Monochrome' },
  { id: 'lb8', image: '/products/5/mockups/des5mock_black.png', title: 'PHANTOM RELIC', subtitle: 'Acid Wash Vintage' },
  { id: 'lb9', image: '/products/11/mockups/des11mock_frontblack.png', title: 'REBEL ARCHIVE', subtitle: 'Heritage Collector Piece' }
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

