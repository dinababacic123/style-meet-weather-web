export const AESTHETICS = [
  'Dark Academia',
  'Light Academia',
  'Clean Girl',
  'Old Money',
  'Cottagecore',
  'Fairycore',
  'Techwear',
  'Cyberpunk',
  'Alt',
  'Retro & Vintage',
  'Coquette',
  'Baddie',
  'Streetwear',
  'Y2K & Grunge'
];

export const OCCASIONS = ['Coffee date', 'Office', 'Casual walk', 'Evening out'];

const CATALOG = {
  'Dark Academia': [
    {
      title: 'Archive & Tweed',
      blurb: 'Classic literary tailoring with houndstooth, knit vests, and structured leather.',
      cold: { top: 'Knit vest over turtleneck', outer: 'Herringbone wool coat', bottom: 'Pleated wool trousers', shoes: 'Leather loafers' },
      mild: { top: 'Crisp Oxford shirt + knit vest', outer: 'Tweed blazer', bottom: 'Tailored dark trousers', shoes: 'Penny loafers' },
      warm: { top: 'Breathable cotton shirt', outer: 'Light linen blazer', bottom: 'High-waist tailored shorts', shoes: 'Leather loafers' }
    },
    {
      title: 'Late Library Edit',
      blurb: 'Moody academic proportions layered for crisp campus walks and quiet cafés.',
      cold: { top: 'Ribbed roll-neck', outer: 'Belted charcoal overcoat', bottom: 'Heavyweight straight trousers', shoes: 'Lace-up leather boots' },
      mild: { top: 'Button-down + V-neck knit', outer: 'Structured wool jacket', bottom: 'Pleated midi skirt', shoes: 'Leather loafers' },
      warm: { top: 'Sleeveless knit shell', outer: 'Lightweight overshirt', bottom: 'Tailored trousers', shoes: 'Pointed flats' }
    },
    {
      title: 'Scholarly Contrast',
      blurb: 'Sharp collegiate lines paired with rich textures and timeless footwear.',
      cold: { top: 'Merino crewneck', outer: 'Double-breasted coat', bottom: 'Corduroy trousers', shoes: 'Chelsea boots' },
      mild: { top: 'Poplin shirt', outer: 'Cardigan or blazer', bottom: 'Straight-leg denim', shoes: 'Oxford shoes' },
      warm: { top: 'Light cotton tee', outer: 'Open button-down', bottom: 'Pleated midi skirt', shoes: 'Flat loafers' }
    }
  ],
  'Light Academia': [
    {
      title: 'Sunlit Classics',
      blurb: 'Soft ivory, oatmeal, and warm stone layers inspired by university courtyards.',
      cold: { top: 'Cream cable knit', outer: 'Oatmeal wool coat', bottom: 'Ecru wide trousers', shoes: 'Tan leather loafers' },
      mild: { top: 'Ivory blouse + knit vest', outer: 'Beige trench or blazer', bottom: 'Pleated cream trousers', shoes: 'Tan loafers' },
      warm: { top: 'Linen button-down', outer: 'Light knit cardigan', bottom: 'Cream linen trousers', shoes: 'Leather flats' }
    },
    {
      title: 'Morning Essay',
      blurb: 'Airy collegiate staples with gentle structure and soft neutral tones.',
      cold: { top: 'Soft beige turtleneck', outer: 'Camel tailored coat', bottom: 'Sand-toned trousers', shoes: 'Ankle boots' },
      mild: { top: 'Striped poplin shirt', outer: 'Cropped cardigan', bottom: 'Midi skirt', shoes: 'Ballet flats' },
      warm: { top: 'Cotton camisole', outer: 'Linen shirt', bottom: 'Midi skirt', shoes: 'Sandals' }
    },
    {
      title: 'Courtyard Stroll',
      blurb: 'Refined academic layering designed for bright skies and breezy afternoons.',
      cold: { top: 'Fine wool sweater', outer: 'Structured coat', bottom: 'Tailored chinos', shoes: 'Loafers' },
      mild: { top: 'White shirt + sweater vest', outer: 'Light trench', bottom: 'Straight trousers', shoes: 'Loafers' },
      warm: { top: 'Breezy cotton top', outer: 'Light shawl', bottom: 'Wide-leg trousers', shoes: 'Flat sandals' }
    }
  ],
  'Clean Girl': [
    {
      title: 'Effortless Slick',
      blurb: 'Minimalist, polished basics with crisp lines and subtle everyday ease.',
      cold: { top: 'Fitted rib base + knit', outer: 'Clean wool coat', bottom: 'Straight-leg trousers', shoes: 'Sleek leather boots' },
      mild: { top: 'Crisp white tee or shirt', outer: 'Tailored trench or blazer', bottom: 'Straight jeans or trousers', shoes: 'Clean sneakers or loafers' },
      warm: { top: 'Fitted tank or white tee', outer: 'Light shirt or cardigan', bottom: 'Tailored shorts or trousers', shoes: 'Minimalist sandals or sneakers' }
    },
    {
      title: 'Everyday Polish',
      blurb: 'Streamlined neutrals and refined staples that stay crisp from morning to evening.',
      cold: { top: 'Cashmere knit', outer: 'Minimalist coat', bottom: 'Wide-leg trousers', shoes: 'Boots' },
      mild: { top: 'Ribbed tank + overshirt', outer: 'Light jacket', bottom: 'Relaxed trousers', shoes: 'Sneakers' },
      warm: { top: 'Breathable tank', outer: 'Linen overshirt', bottom: 'Linen trousers', shoes: 'Slides' }
    },
    {
      title: 'Crisp & Minimal',
      blurb: 'Uncluttered silhouettes focused on clean fit and versatile pieces.',
      cold: { top: 'Thermal base + knit', outer: 'Puffer or wool coat', bottom: 'Straight denim', shoes: 'Boots' },
      mild: { top: 'Cotton crew tee', outer: 'Blazer', bottom: 'Trousers', shoes: 'Loafers' },
      warm: { top: 'Cropped cotton tee', outer: 'Light layer', bottom: 'Shorts', shoes: 'Sneakers' }
    }
  ],
  'Old Money': [
    {
      title: 'Timeless Reserve',
      blurb: 'Understated heritage tailoring, clean white shirts, trench coats, and quiet luxury.',
      cold: { top: 'Fine merino knit', outer: 'Camel or navy wool coat', bottom: 'Tailored wool trousers', shoes: 'Leather loafers' },
      mild: { top: 'Crisp white button-down', outer: 'Belted trench coat', bottom: 'Pleated trousers', shoes: 'Classic loafers' },
      warm: { top: 'Piqué polo or silk top', outer: 'Light blazer', bottom: 'Tailored chinos or shorts', shoes: 'Leather loafers or flats' }
    },
    {
      title: 'Clubhouse Edit',
      blurb: 'Classic proportions and refined fabrics that never chase fleeting trends.',
      cold: { top: 'Cable crewneck', outer: 'Structured overcoat', bottom: 'Straight trousers', shoes: 'Chelsea boots' },
      mild: { top: 'Striped shirt', outer: 'Knit sweater draped', bottom: 'Tailored trousers', shoes: 'Loafers' },
      warm: { top: 'Sleeveless knit top', outer: 'Light cardigan', bottom: 'Tailored shorts', shoes: 'Leather flats' }
    },
    {
      title: 'Heritage Tailored',
      blurb: 'Poised everyday dressing anchored by clean lines and discreet accessories.',
      cold: { top: 'Turtleneck knit', outer: 'Double-breasted coat', bottom: 'Wool trousers', shoes: 'Leather boots' },
      mild: { top: 'White shirt', outer: 'Trench coat', bottom: 'Midi skirt or trousers', shoes: 'Ballet flats or loafers' },
      warm: { top: 'Linen shirt', outer: 'Light knit', bottom: 'Tailored trousers', shoes: 'Sandals' }
    }
  ],
  Cottagecore: [
    {
      title: 'Meadow & Linen',
      blurb: 'Flowy linen, botanical prints, earthy tones, and relaxed pastoral layering.',
      cold: { top: 'Knit cardigan over blouse', outer: 'Wool coat', bottom: 'Flowy midi skirt + tights', shoes: 'Lace-up boots' },
      mild: { top: 'Floral or linen blouse', outer: 'Knit cardigan', bottom: 'Flowy midi skirt', shoes: 'Mary Jane or ballet flats' },
      warm: { top: 'Airy linen top', outer: 'Light cotton cardigan', bottom: 'Flowy linen skirt or dress', shoes: 'Flat sandals' }
    },
    {
      title: 'Countryside Picnic',
      blurb: 'Soft natural textures and romantic country silhouettes made for open air.',
      cold: { top: 'Chunky knit sweater', outer: 'Quilted or wool coat', bottom: 'Earth-tone skirt + tights', shoes: 'Boots' },
      mild: { top: 'Puff-sleeve blouse', outer: 'Denim or knit jacket', bottom: 'Tiered midi skirt', shoes: 'Flats' },
      warm: { top: 'Floral cotton top', outer: 'Light wrap', bottom: 'Flowy skirt', shoes: 'Sandals' }
    },
    {
      title: 'Orchard Layers',
      blurb: 'Gentle earthy hues with breathable fabrics and easy movement.',
      cold: { top: 'Thermal + knit top', outer: 'Long wool coat', bottom: 'Trousers or midi skirt', shoes: 'Boots' },
      mild: { top: 'Linen blouse', outer: 'Cardigan', bottom: 'Wide-leg trousers', shoes: 'Flats' },
      warm: { top: 'Breathable linen top', outer: 'Light overshirt', bottom: 'Linen shorts or skirt', shoes: 'Sandals' }
    }
  ],
  Fairycore: [
    {
      title: 'Woodland Ethereal',
      blurb: 'Dreamy, airy layers, delicate details, and nature-inspired fantasy tones.',
      cold: { top: 'Soft knit over sheer/lace top', outer: 'Flowing wool or cape coat', bottom: 'Flowy skirt + tights', shoes: 'Lace-up boots' },
      mild: { top: 'Delicate flutter blouse', outer: 'Soft knit cardigan', bottom: 'Flowy midi/maxi skirt', shoes: 'Delicate flats' },
      warm: { top: 'Airy sheer or linen top', outer: 'Lightweight wrap', bottom: 'Flowy skirt', shoes: 'Strappy flats' }
    },
    {
      title: 'Moss & Mist',
      blurb: 'Enchanted woodland greens and soft lavender-mist accents with weightless drape.',
      cold: { top: 'Fine knit + lace layer', outer: 'Insulated coat', bottom: 'Layered skirt + thermals', shoes: 'Boots' },
      mild: { top: 'Soft blouse', outer: 'Cardigan', bottom: 'Flowy skirt', shoes: 'Flats' },
      warm: { top: 'Light airy top', outer: 'Sheer layer', bottom: 'Flowy skirt or shorts', shoes: 'Sandals' }
    },
    {
      title: 'Secret Glade',
      blurb: 'Light-catching textures and romantic movement for outdoor wandering.',
      cold: { top: 'Knit top', outer: 'Coat', bottom: 'Skirt + tights', shoes: 'Boots' },
      mild: { top: 'Blouse', outer: 'Light cardigan', bottom: 'Skirt', shoes: 'Flats' },
      warm: { top: 'Airy top', outer: 'Light wrap', bottom: 'Skirt', shoes: 'Sandals' }
    }
  ],
  Techwear: [
    {
      title: 'Spec Shell & Cargo',
      blurb: 'Weather-ready technical fabrics, multi-pocket utility, straps, and dark tones.',
      cold: { top: 'Thermal base + tech fleece', outer: 'Waterproof shell parka', bottom: 'Articulated cargo pants', shoes: 'Technical weather boots' },
      mild: { top: 'Technical base tee', outer: 'Water-resistant shell jacket', bottom: 'Utility cargo trousers', shoes: 'Tech runners or boots' },
      warm: { top: 'Breathable tech tee', outer: 'Lightweight packable shell', bottom: 'Utility cargo shorts', shoes: 'Breathable runners' }
    },
    {
      title: 'Urban Grid',
      blurb: 'Functional strap and pocket details built for wind, rain, and fast city transit.',
      cold: { top: 'Mid-layer fleece', outer: 'Storm shell jacket', bottom: 'Storm cargo pants', shoes: 'All-weather boots' },
      mild: { top: 'Mock-neck tech top', outer: 'Windproof shell', bottom: 'Cargo trousers', shoes: 'Sneakers' },
      warm: { top: 'Moisture-wicking tee', outer: 'Light shell', bottom: 'Cargo shorts', shoes: 'Sneakers' }
    },
    {
      title: 'Tactical Minimal',
      blurb: 'Clean dark modular layers engineered for unpredictable weather.',
      cold: { top: 'Thermal top + fleece', outer: 'Insulated shell', bottom: 'Cargo pants', shoes: 'Boots' },
      mild: { top: 'Tech tee', outer: 'Shell jacket', bottom: 'Cargo pants', shoes: 'Sneakers' },
      warm: { top: 'Light tech top', outer: 'Light jacket', bottom: 'Shorts', shoes: 'Sneakers' }
    }
  ],
  Cyberpunk: [
    {
      title: 'Neon Conduit',
      blurb: 'Futuristic urban streetwear with weather-resistant shells, straps, and bold contrast.',
      cold: { top: 'High-collar tech layer', outer: 'Futuristic storm coat', bottom: 'Strap utility trousers', shoes: 'Chunky tech boots' },
      mild: { top: 'Graphic or mesh-panel top', outer: 'Cropped tech jacket', bottom: 'Utility trousers', shoes: 'Futuristic sneakers' },
      warm: { top: 'Sleeveless tech top', outer: 'Light cropped jacket', bottom: 'Utility shorts', shoes: 'Sneakers' }
    },
    {
      title: 'Night District',
      blurb: 'Sharp futuristic silhouettes with pocketed hardware and high-energy accents.',
      cold: { top: 'Thermal + zip top', outer: 'Insulated jacket', bottom: 'Cargo trousers', shoes: 'Boots' },
      mild: { top: 'Fitted tech tee', outer: 'Shell jacket', bottom: 'Cargo trousers', shoes: 'Sneakers' },
      warm: { top: 'Tech tank', outer: 'Light outer', bottom: 'Shorts', shoes: 'Sneakers' }
    },
    {
      title: 'Synth Utility',
      blurb: 'Functional urban armor-inspired layers balanced for day or night.',
      cold: { top: 'Layer tee + knit', outer: 'Weather coat', bottom: 'Utility pants', shoes: 'Boots' },
      mild: { top: 'Tech tee', outer: 'Jacket', bottom: 'Trousers', shoes: 'Sneakers' },
      warm: { top: 'Tank', outer: 'Light layer', bottom: 'Shorts', shoes: 'Sneakers' }
    }
  ],
  Alt: [
    {
      title: 'Subculture Shadow',
      blurb: 'Dark layered silhouettes, leather jackets, plaid skirts, hardware, and platform boots.',
      cold: { top: 'Dark knit + mesh/base layer', outer: 'Leather or dark coat', bottom: 'Plaid skirt or dark trousers + tights', shoes: 'Platform boots' },
      mild: { top: 'Dark graphic or mesh top', outer: 'Leather jacket', bottom: 'Plaid mini/midi skirt or dark jeans', shoes: 'Platform boots' },
      warm: { top: 'Dark tank or tee', outer: 'Light overshirt', bottom: 'Plaid skirt or dark shorts', shoes: 'Platform sandals or boots' }
    },
    {
      title: 'Goth & Punk Edit',
      blurb: 'Rebellious dark styling with bold hardware, chains, and chunky footwear.',
      cold: { top: 'Heavy dark knit', outer: 'Leather jacket or coat', bottom: 'Dark trousers or skirt', shoes: 'Chunky platform boots' },
      mild: { top: 'Dark band/graphic tee', outer: 'Leather jacket', bottom: 'Dark jeans or skirt', shoes: 'Platform boots' },
      warm: { top: 'Dark tank', outer: 'Light jacket', bottom: 'Dark shorts or skirt', shoes: 'Chunky shoes' }
    },
    {
      title: 'E-Edge & Grunge',
      blurb: 'Layered dark pieces with sharp contrast and statement platform soles.',
      cold: { top: 'Layered dark top', outer: 'Coat or leather jacket', bottom: 'Dark pants or skirt', shoes: 'Platform boots' },
      mild: { top: 'Mesh or graphic top', outer: 'Jacket', bottom: 'Plaid skirt or jeans', shoes: 'Boots' },
      warm: { top: 'Cropped dark top', outer: 'Light layer', bottom: 'Shorts or skirt', shoes: 'Platform shoes' }
    }
  ],
  'Retro & Vintage': [
    {
      title: 'Mid-Century A-Line',
      blurb: 'Classic 1950s–90s silhouettes, polka dots or houndstooth, berets, and high waists.',
      cold: { top: 'Vintage knit top', outer: 'Classic retro coat', bottom: 'High-waist A-line skirt or trousers', shoes: 'Retro leather boots or heels' },
      mild: { top: 'Polka-dot or vintage blouse', outer: 'Retro jacket or cardigan', bottom: 'High-waist A-line skirt or jeans', shoes: 'Retro flats or heels' },
      warm: { top: 'Vintage-cut top', outer: 'Light cardigan', bottom: 'High-waist A-line skirt or shorts', shoes: 'Retro sandals or flats' }
    },
    {
      title: '90s Thrifted Edit',
      blurb: 'Nostalgic decades-spanning staples paired with clean modern tailoring.',
      cold: { top: 'Vintage sweater', outer: 'Classic coat', bottom: 'High-waist trousers', shoes: 'Boots' },
      mild: { top: 'Retro printed top', outer: 'Blazer or jacket', bottom: 'High-waist jeans or skirt', shoes: 'Loafers or flats' },
      warm: { top: 'Retro tee or tank', outer: 'Light layer', bottom: 'High-waist shorts or skirt', shoes: 'Sandals' }
    },
    {
      title: 'Houndstooth & Beret',
      blurb: 'Playful vintage pattern mixing with timeless waist-defining lines.',
      cold: { top: 'Knit top', outer: 'Classic coat', bottom: 'Houndstooth trousers or skirt', shoes: 'Boots' },
      mild: { top: 'Blouse', outer: 'Retro jacket', bottom: 'A-line skirt', shoes: 'Flats' },
      warm: { top: 'Light top', outer: 'Light wrap', bottom: 'Skirt or shorts', shoes: 'Sandals' }
    }
  ],
  Coquette: [
    {
      title: 'Ribbon & Ballet',
      blurb: 'Hyper-feminine romance with satin bows, lace, corset/bodice details, and soft blush.',
      cold: { top: 'Soft knit with bow/lace detail', outer: 'Cozy coat', bottom: 'Mini/midi skirt + tights', shoes: 'Ribbon-tie or lace-detail flats/boots' },
      mild: { top: 'Lace or corset-style top', outer: 'Soft cardigan', bottom: 'Mini or flowy skirt', shoes: 'Ballet flats or ribbon heels' },
      warm: { top: 'Puff-sleeve or lace top', outer: 'Light shrug/cardigan', bottom: 'Mini skirt or shorts', shoes: 'Strappy flats' }
    },
    {
      title: 'Pearl & Lace',
      blurb: 'Victorian and balletcore charm in soft rose, cream, and delicate trim.',
      cold: { top: 'Knit cardigan top', outer: 'Soft coat', bottom: 'Skirt + tights', shoes: 'Ballet flats or boots' },
      mild: { top: 'Lace-trim top', outer: 'Cardigan', bottom: 'Skirt', shoes: 'Ballet flats' },
      warm: { top: 'Light feminine top', outer: 'Light layer', bottom: 'Mini skirt', shoes: 'Flats' }
    },
    {
      title: 'Soft Boudoir Day',
      blurb: 'Delicate bows, soft knitwear, and graceful lines for daytime outings.',
      cold: { top: 'Warm knit', outer: 'Coat', bottom: 'Skirt + tights', shoes: 'Boots or flats' },
      mild: { top: 'Blouse', outer: 'Cardigan', bottom: 'Skirt', shoes: 'Flats' },
      warm: { top: 'Light top', outer: 'Light wrap', bottom: 'Skirt or shorts', shoes: 'Sandals' }
    }
  ],
  Baddie: [
    {
      title: 'Crimson Heat',
      blurb: 'Bold, confident silhouettes with rich crimson/dark contrast and sculpted proportions.',
      cold: { top: 'Sculpted knit top', outer: 'Sleek coat or leather jacket', bottom: 'Fitted or flared trousers', shoes: 'Heeled or sleek boots' },
      mild: { top: 'Fitted or sculpted top', outer: 'Cropped jacket or blazer', bottom: 'Fitted trousers or jeans', shoes: 'Sleek heels or boots' },
      warm: { top: 'Sculpted tank or top', outer: 'Light cropped jacket', bottom: 'Fitted shorts or trousers', shoes: 'Strappy heels or sandals' }
    },
    {
      title: 'After-Hours Edge',
      blurb: 'High-impact evening and city look with sharp lines and dark/red drama.',
      cold: { top: 'Fitted knit', outer: 'Leather jacket or coat', bottom: 'Trousers', shoes: 'Boots' },
      mild: { top: 'Statement top', outer: 'Blazer or jacket', bottom: 'Trousers or skirt', shoes: 'Heels or boots' },
      warm: { top: 'Fitted top', outer: 'Light jacket', bottom: 'Skirt or shorts', shoes: 'Sandals' }
    },
    {
      title: 'Velvet & Leather',
      blurb: 'Confident, commanding styling balanced with weather-smart layers.',
      cold: { top: 'Warm knit', outer: 'Coat', bottom: 'Trousers', shoes: 'Boots' },
      mild: { top: 'Fitted top', outer: 'Jacket', bottom: 'Jeans or trousers', shoes: 'Boots' },
      warm: { top: 'Tank', outer: 'Light wrap', bottom: 'Shorts or skirt', shoes: 'Sandals' }
    }
  ],
  Streetwear: [
    {
      title: 'Oversized Cargo',
      blurb: 'Relaxed skate and hip-hop proportions with wide cargos, hoodies, and bold sneakers.',
      cold: { top: 'Oversized hoodie', outer: 'Puffer or varsity jacket', bottom: 'Wide cargo pants', shoes: 'Statement sneakers' },
      mild: { top: 'Oversized graphic tee', outer: 'Hoodie or varsity jacket', bottom: 'Baggy jeans or cargos', shoes: 'Statement sneakers' },
      warm: { top: 'Oversized tee', outer: 'Light jacket or hoodie', bottom: 'Cargo shorts or baggy pants', shoes: 'Sneakers' }
    },
    {
      title: 'Skate & Varsity',
      blurb: 'Easygoing street staples built for comfort, movement, and standout sneakers.',
      cold: { top: 'Heavy hoodie', outer: 'Varsity or puffer jacket', bottom: 'Baggy denim', shoes: 'Sneakers' },
      mild: { top: 'Tee', outer: 'Varsity jacket', bottom: 'Cargo pants', shoes: 'Sneakers' },
      warm: { top: 'Tee', outer: 'Light overshirt', bottom: 'Shorts', shoes: 'Sneakers' }
    },
    {
      title: 'Block & Baggy',
      blurb: 'Generous cuts and clean street footwear ready for all-day wear.',
      cold: { top: 'Hoodie', outer: 'Coat or jacket', bottom: 'Wide cargos', shoes: 'Sneakers or boots' },
      mild: { top: 'Oversized tee', outer: 'Jacket', bottom: 'Baggy jeans', shoes: 'Sneakers' },
      warm: { top: 'Light tee', outer: 'Light layer', bottom: 'Shorts', shoes: 'Sneakers' }
    }
  ],
  'Y2K & Grunge': [
    {
      title: 'Low-Rise & Plaid',
      blurb: 'Early-2000s Y2K attitude meets 90s grunge with wide/low-waist denim, plaid, and chunky shoes.',
      cold: { top: 'Layered/mesh top + plaid shirt', outer: 'Leather jacket or coat', bottom: 'Wide or distressed denim', shoes: 'Chunky boots or shoes' },
      mild: { top: 'Fitted/mesh top + open plaid shirt', outer: 'Leather jacket', bottom: 'Low-waist or wide denim', shoes: 'Chunky sneakers or boots' },
      warm: { top: 'Cropped or mesh top', outer: 'Light plaid or denim layer', bottom: 'Low-waist shorts or wide pants', shoes: 'Chunky shoes or sandals' }
    },
    {
      title: '90s Raw Mix',
      blurb: 'Distressed textures, layered tops, and unapologetic retro-grunge energy.',
      cold: { top: 'Grunge knit or flannel', outer: 'Leather jacket', bottom: 'Distressed jeans', shoes: 'Chunky boots' },
      mild: { top: 'Layered top', outer: 'Flannel or leather jacket', bottom: 'Wide denim', shoes: 'Chunky shoes' },
      warm: { top: 'Graphic/mesh top', outer: 'Light layer', bottom: 'Denim shorts', shoes: 'Sneakers' }
    },
    {
      title: 'Millennium Edge',
      blurb: 'Playful Y2K details grounded by relaxed grunge staples.',
      cold: { top: 'Layer top', outer: 'Jacket', bottom: 'Wide pants', shoes: 'Boots' },
      mild: { top: 'Top + flannel', outer: 'Jacket', bottom: 'Jeans', shoes: 'Chunky shoes' },
      warm: { top: 'Light top', outer: 'Light layer', bottom: 'Shorts', shoes: 'Shoes' }
    }
  ]
};

export function buildLooks({ feels, rain, wind, range }, aes = 'Clean Girl', occ = 'Coffee date') {
  const safeFeels = Number.isFinite(Number(feels)) ? Number(feels) : 15;
  const wet = Number(rain) >= 40;
  const windy = Number(wind) >= 22;
  const bigSwing = Number(range) >= 8;

  const band = safeFeels < 9 ? 'cold' : safeFeels < 22 ? 'mild' : 'warm';
  const templates = CATALOG[aes] || CATALOG['Clean Girl'];

  return templates.map((tpl, idx) => {
    const v = tpl[band];
    const outerName = (bigSwing || windy || wet) && band === 'warm'
      ? `${v.outer} (layer backup)`
      : v.outer;

    const usesShorts = band === 'warm' && /\bshorts\b/i.test(v.bottom);
    const usesCoat = band === 'cold' || wet || windy;

    const pieces = [
      { role: 'outer', icon: usesCoat ? 'coat' : 'tee', name: outerName },
      { role: 'top', icon: 'tee', name: v.top },
      { role: 'bottom', icon: usesShorts ? 'shorts' : 'trousers', name: v.bottom },
      {
        role: 'shoes',
        icon: band === 'cold' || wet ? 'boot' : 'sneaker',
        name: wet ? `Waterproof ${v.shoes}` : v.shoes
      }
    ];

    let score = 85;
    if (occ === 'Office' && idx === 0) score += 10;
    else if (occ === 'Coffee date' && idx === 1) score += 9;
    else if (occ === 'Casual walk' && idx === 2) score += 9;
    else if (occ === 'Evening out' && idx === 1) score += 8;
    else score += (2 - idx) * 2;

    if (wet && pieces[3].icon === 'boot') score += 3;
    if (windy && idx === 0) score += 2;

    return {
      title: tpl.title,
      style: `${aes} · ${occ}`,
      blurb: tpl.blurb,
      score: Math.min(99, Math.max(76, score)),
      pieces
    };
  });
}
