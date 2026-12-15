/* Project data. Seven projects, one per category. Each image sits in
   exactly one stack and is shown in the project view as a plain image.

   Image entry fields:
     src      file name inside assets/
     alt      real alt text
     w, h     pixel size (keeps the layout stable)

   A project may add a cover object (same fields) to use a different
   image on its card. Without one, the card uses images[0]. The cover
   never changes the stack order.
*/
window.PORTFOLIO = {
  projects: [
    {
      id: 'brand',
      name: "Branding & Logo Designing",
      subtitle: "Logos, wordmarks & identity systems",
      images: [
        {
          src: "theon-logo.jpg",
          alt: "THEON wordmark in orange, set in a heavy brush-cut display face.",
          w: 1400, h: 1400
        },
        {
          src: "theon-bottle-cut.png",
          alt: "The THEON bottle above an orange gift box on a pale grey background.",
          w: 1400, h: 1050
        },
        {
          src: "theon-bottle-white.jpg",
          alt: "White THEON bottle in an open white box with wood wool, shot from above.",
          w: 1600, h: 1200
        },
        {
          src: "theon-free-mockup-black.jpg",
          alt: "Open black THEON gift box with the black bottle inside, shot from above on a dark background.",
          w: 1600, h: 1200
        },
        {
          src: "theon-app.jpg",
          alt: "Three THEON community app screens on a dark navy background.",
          w: 1600, h: 899
        },
        {
          src: "theon-logo-89-face.jpg",
          alt: "T-ON logotype in black on white: a geometric wordmark with a face profile cut into the O.",
          w: 1400, h: 1400
        },
        {
          src: "theon-logo-89-globe.jpg",
          alt: "T-ON logotype in black on white: a geometric wordmark with a globe cut into the O.",
          w: 1400, h: 1400
        },
        {
          src: "theon-studio-light.jpg",
          alt: "theon studio logo rebranding sheet on a light grey background: a white social post with four square T-ON mark tiles above a wide dark image with the mark in white, and a blue strip reading theon studio, rebranding the logo.",
          w: 1400, h: 1320
        },
        {
          src: "theon-studio-dark.jpg",
          alt: "Dark version of the theon studio logo rebranding sheet: the T-ON mark on four square social tiles and a large dark image over a crumpled dark texture, with a dark blue strip reading theon studio, rebranding the logo.",
          w: 1400, h: 1384
        },
        {
          src: "theon-studio-light-alt.jpg",
          alt: "Second version of the light theon studio sheet: the same four social tiles and wide dark image with the T-ON mark in white, set under a crumpled paper texture above the blue strip.",
          w: 1400, h: 1384
        },
        {
          src: "theon-type-outline.jpg",
          alt: "Outlined theon wordmark in black on white: large geometric outline letterforms with small notes set inside and around them, such as top, Art, Flow, editing, grow, community, quality and creative?.",
          w: 1600, h: 674
        },
        {
          src: "theon-logo-v3.jpg",
          alt: "Black angular THEON lettering study on a white background.",
          w: 1560, h: 1600
        },
        {
          src: "theon-glow-yellow.jpg",
          alt: "THEON glow wordmark in yellow on black: the word THEON in soft, wavy glowing yellow letterforms, with a faint shattered-panel shape outlined behind it.",
          w: 1600, h: 1600
        },
        {
          src: "theon-glow-white.jpg",
          alt: "THEON glow wordmark in white on black: the word THEON in soft, wavy glowing white letterforms, with a faint shattered-panel shape outlined behind it.",
          w: 1600, h: 1600
        },
        {
          src: "saitostrian-wordmark.jpg",
          alt: "SAITOSTRIAN wordmark in jagged, hand-drawn black lettering on white: sharp thorn-like strokes spell the name, with a small eye inside one letter, a beaded chain and a crystal charm hanging below.",
          w: 1600, h: 1066
        },
        {
          src: "kangaroo-bw.jpg",
          alt: "Kangaroo Basket mark: a leaf-shaped X in black on white.",
          w: 1400, h: 1400
        },
        {
          src: "kangaroo-loop-blue.jpg",
          alt: "Loop mark in blue on white: four curved loops crossing to form an X, in teal, sky blue and navy with soft shadows.",
          w: 1400, h: 1400
        },
        {
          src: "kangaroo-loop-orange.jpg",
          alt: "Loop mark in orange on white: four curved loops crossing to form an X, in orange, coral and brown with soft shadows.",
          w: 1400, h: 1400
        },
        {
          src: "kangaroo-identity.jpg",
          alt: "Kangaroo Basket logo and social templates on deep-green leaf photography.",
          w: 1600, h: 1585
        },
        {
          src: "kangaroo-mark-white.jpg",
          alt: "Kangaroo Basket mark in white on black: a kangaroo holding a grocery basket with a bottle, carton and baguette.",
          w: 1400, h: 1400
        },
        {
          src: "kangaroo-mark-blue.jpg",
          alt: "Kangaroo Basket colour mark in cyan and navy blue on white: a kangaroo holding a grocery basket with a bottle, carton and baguette.",
          w: 1400, h: 1400
        },
        {
          src: "kangaroo-mark-orange.jpg",
          alt: "Kangaroo Basket colour mark in orange on white: a kangaroo holding a grocery basket with a bottle, carton and baguette.",
          w: 1400, h: 1400
        },
        {
          src: "aronia-recruiting.jpg",
          alt: "ARONIA STUDIO recruiting banner with the studio logo.",
          w: 1400, h: 1400
        },
        {
          src: "aronia-header.jpg",
          alt: "ARONIA STUDIO recruiting header: the name and the line A professional GFX team beside layered orange, red and green planets on a dark background.",
          w: 1200, h: 480
        },
        {
          src: "aronia-artistic.jpg",
          alt: "ARONIA STUDIO wordmark as a colour art piece: hand-drawn letters in red, teal, tan, blue, green and pale blue on white.",
          w: 1600, h: 1600
        },
        {
          src: "orchery-logo.jpg",
          alt: "ORCHERY APPARELS wordmark in a fine serif with a star inside the O.",
          w: 1200, h: 1200
        },
        {
          src: "archived-logo.png",
          alt: "THE ARCHIVED RACK CO. vintage script wordmark.",
          w: 1200, h: 1200
        },
        {
          src: "leaf-logo.jpg",
          alt: "LEAF logo on white: a green leaf curves into the ascender of the letter f, with the letters eal in black beside it.",
          w: 1400, h: 1400
        },
        {
          src: "leaf-mockup.jpg",
          alt: "LEAF phone mockup on white: two black phones showing the LEAF logo on screen, beside the logo and the lines Plant trees, save lives and Donate us: 00001338829.",
          w: 1600, h: 1600
        },
        {
          src: "sakura-logo-pink.jpg",
          alt: "Sakura Editions logo on white: an origami star made of pink folded triangles above the open-lettered Sakura Editions wordmark.",
          w: 1400, h: 1400
        },
        {
          src: "sakura-logo-white-on-black.jpg",
          alt: "Sakura Editions logo on black: the origami star drawn in thin white outlines above the white Sakura Editions wordmark.",
          w: 1400, h: 1400
        },
        {
          src: "sakura-logo-black-on-white.jpg",
          alt: "Sakura Editions logo on white: the origami star in solid black folded triangles above the black Sakura Editions wordmark.",
          w: 1400, h: 1400
        },
        {
          src: "sakura-logo-black-outline.jpg",
          alt: "Sakura Editions logo on white: the origami star drawn in fine black lines above the black Sakura Editions wordmark.",
          w: 1400, h: 1400
        },
        {
          src: "editverse-board-blue.jpg",
          alt: "EDITVERSE brand board in blue on a dark grey background: business cards, an ID card with an Aa type specimen, a card with the V EDITVERSE team logo and a blue Japanese type strip.",
          w: 1200, h: 1600
        },
        {
          src: "editverse-board-purple.jpg",
          alt: "EDITVERSE brand board in purple on a dark grey background: business cards, an ID card with an Aa type specimen, a card with the V EDITVERSE team logo and a purple Japanese type strip.",
          w: 1200, h: 1600
        }
      ]
    },
    {
      id: 'web',
      name: "UI/UX Web Design",
      subtitle: "App interfaces & web concepts",
      images: [
        {
          src: "theon-studios-app.jpg",
          alt: "THEON STUDIOS video app UI on three phones against a dark blue-grey background: a title screen with a character illustration and the THEON STUDIOS name, a 2021 Throwback edits feed, and a GFX grid tab with edit cards.",
          w: 1600, h: 900
        },
        {
          src: "weather-timer-app.jpg",
          alt: "Weather and focus-timer app UI on two phones against a blue-grey background: a weather screen for Bangladesh, Dhaka showing 6 hours left, sunrise and sunset times and a three-day forecast, and a timer screen with highest record, last record and a 00.00.00 start timer.",
          w: 1400, h: 1400
        },
        {
          src: "weather-timer-app-purple.jpg",
          alt: "Purple version of the weather and focus-timer app UI on two phones: the same Dhaka weather screen with 6 hours left and the timer screen with highest record, last record and a 00.00.00 start timer, set on a lilac background.",
          w: 1080, h: 1080
        },
        {
          src: "audiofi-music-app.jpg",
          alt: "AudioFi music app UI on a purple background: a now-playing carousel with The Weeknd Die For You album art and Sound Of Pulling Heaven Down, playback controls and a lyrics card.",
          w: 1486, h: 1600
        },
        {
          src: "recmc-coming-soon.jpg",
          alt: "RECMC announcement on black: glowing white text reading RECMC is arriving soon, with thin pink lines on the right and the name Robotics and Electronics Club of Milestone College at the top.",
          w: 1600, h: 901
        }
      ]
    },
    {
      id: 'poster',
      name: "Posters",
      subtitle: "Editorial, event & album posters",
      cover: {
        src: "poster-theon-studios-network.jpg",
        alt: "THEON STUDIOS AND NETWORK poster: large white and black lettering over a bright green hill and blue sky, with a giant eyeball, a white heart, a pink jellyfish, a classical statue bust, a white globe mark and a black smiley.",
        w: 1400, h: 1400
      },
      images: [
        {
          src: "the-end-moveend.jpg",
          alt: "THE END poster: big white hand-drawn lettering over dark grain, faint figure below, line This is where the movie ends.",
          w: 6480, h: 8100
        },
        {
          src: "poster-yor.jpg",
          alt: "SPY×FAMILY editorial poster for Yor, made of collage and type.",
          w: 1500, h: 1876
        },
        {
          src: "poster-anya.jpg",
          alt: "SPY×FAMILY editorial poster for Anya, made of collage and type.",
          w: 1500, h: 1876
        },
        {
          src: "poster-theon-studios-network.jpg",
          alt: "THEON STUDIOS AND NETWORK poster: large white and black lettering over a bright green hill and blue sky, with a giant eyeball, a white heart, a pink jellyfish, a classical statue bust, a white globe mark and a black smiley.",
          w: 1400, h: 1400
        },
        {
          src: "poster-anime-summer-fest.jpg",
          alt: "Anime Summer Fest 2022 poster in dark purple: big purple OA numerals and 4 June, faint manga girls, and the lines AE Presents ANIME SUMMER FEST 2022, TICKET 250TK, VENUE: SHAHEEN HALL and DHAKA, BANGLADESH.",
          w: 1400, h: 1750
        },
        {
          src: "poster-reminisce.jpg",
          alt: "Reminisce T-Shirt Shop poster in neon lime green and black: large vertical REMINISCE lettering dissolving into horizontal bars, small labels GLASSES, PENDANT, WHITE SHIRT, T-SHIRT and WATCH, and the lines TSHOP 89. and 14.04.2023.",
          w: 1400, h: 1751
        },
        {
          src: "poster-demon.jpg",
          alt: "DEMON shoe poster: a yellow and white Air Jordan 1 high trimmed with sunflowers over huge black DEMON lettering, with a Parental Advisory Explicit Lyrics block, PG-13, R and NC-17 ratings, a barcode column and the labels SHOE DESIGN and 05.02.2022.",
          w: 1400, h: 1750
        },
        {
          src: "poster-dodge.jpg",
          alt: "Retro typographic poster for the Dodge Challenger.",
          w: 1400, h: 1750
        },
        {
          src: "ghoul-alt-1.jpg",
          alt: "GHOUL colour variant in dark indigo: the figure behind the shutter with a blue and pink glitch effect.",
          w: 1117, h: 1489
        },
        {
          src: "ghoul-alt-2.jpg",
          alt: "GHOUL colour variant in pale cyan and yellow: the figure rendered in light noise with a yellow and pink glitch effect.",
          w: 1117, h: 1489
        },
        {
          src: "weeknd-art.jpg",
          alt: "Album art concept for The Weeknd, Die For You.",
          w: 1400, h: 1400
        },
        {
          src: "poster-temple.jpg",
          alt: "Documentary poster for The Temple 1889.",
          w: 1400, h: 1400
        },
        {
          src: "poster-fleepwalker.jpg",
          alt: "FLEEPWALKER poster.",
          w: 1400, h: 1750
        },
        {
          src: "poster-fuckerror.jpg",
          alt: "FUCK ERROR glitch poster.",
          w: 1400, h: 1400
        },
        {
          src: "poster-volleyball.jpg",
          alt: "Volleyball editorial poster with a blue and yellow volleyball, manga panels and the headline VOLLEYBALL.",
          w: 1279, h: 1600
        },
        {
          src: "cover-skeleton.jpg",
          alt: "Black-and-white cover with a skull made of noise under a metal wordmark and the line I'm not a skeleton, it's just bone.",
          w: 1536, h: 1536
        }
      ]
    },
    {
      id: 'type',
      name: "Typography",
      subtitle: "Lettering studies & type posters",
      images: [
        {
          src: "simple-lettering-study.jpg",
          alt: "SIMPLE lettering study on off-white paper: hand-drawn liquid letters spelling SIMPLE with a small dash, thin black outlines and a soft green, blue and yellow gradient inside.",
          w: 1400, h: 1400
        },
        {
          src: "poster-the-end-typography.jpg",
          alt: "THE END typographic poster: huge white blobby lettering spelling THE END on a dark speckled black background, with the small line THIS IS WHERE THE MOVE ENDS, a faint monochrome anime girl below, the date 15.06.2022 down the right side and MOVEEND at the bottom.",
          w: 1600, h: 2000
        },
        {
          src: "moveend-wordmark.jpg",
          alt: "MOVEEND wordmark study: black hand-drawn spiked lettering on a white background.",
          w: 1600, h: 1066
        }
      ]
    },
    {
      id: 'abstract',
      name: "Abstract Design",
      subtitle: "Patterns, textures & shape studies",
      images: [
        {
          src: "orchery-typographic-pattern.jpg",
          alt: "ORCHERY typographic pattern: the word ORCHERY stacked in six rows of heavy geometric letterforms in red and black, with a grainy print texture.",
          w: 1400, h: 1400
        },
        {
          src: "abstract-green-smoke.jpg",
          alt: "Abstract green smoke on a near-black background: a bright green wisp swirling upward in a curved crescent, with a darker green spiral inside and a faint blue edge.",
          w: 1400, h: 1749
        },
        {
          src: "abstract-glitch-waves.jpg",
          alt: "Glitch waves: a black-and-white pixelated pattern of symmetric horizontal waves across the frame.",
          w: 1600, h: 735
        },
        {
          src: "touch-of-death.jpg",
          alt: "A Touch of Death illustration on crumpled grey paper: a black ink skeletal hand reaching down around a small scribbled face toward a black scribbled orb and crossed-out mark, with scattered bats, the number 89, the lettering A Touch of Death, a small 2xc and a radiating scythe-like shape at the lower right.",
          w: 1400, h: 1750
        },
        {
          src: "theon-shard-abstract.jpg",
          alt: "THEON shard abstract on a dark background: the THEON wordmark in pale pink over angular teal polygon shards, with overlapping lilac shapes.",
          w: 1600, h: 1600
        }
      ]
    },
    {
      id: 'apparel',
      name: "Orchery Apparel",
      subtitle: "Clothing graphics, merch & campaigns",
      images: [
        {
          src: "spiderpunk-product-poster.jpg",
          alt: "SPIDERPUNK product poster: a model in a white tee with yellow SPIDERVERSE lettering, an orange side panel reading SPIDERPUNK EXCLUSIVE with barcode 01/30, the ORCHERY APPARELS logo at the top right and an ORCHERY SPIDERPUNK LIMITED EDITION badge at the bottom right.",
          w: 800, h: 800
        },
        {
          src: "spiderpunk-hoodie.jpg",
          alt: "White hoodie mockup on a blue sky background: the chest reads ACROSS THE HOBARY DOOM over SPIDERVERSE in red arched lettering, with PUNK EDITION below.",
          w: 800, h: 800
        },
        {
          src: "spiderpunk-cap.jpg",
          alt: "White cap worn by a model holding the brim with both hands: the front reads ACROSS THE HOBARY DOOM over SPIDERVERSE in yellow arched lettering, with PUNK EDITION below.",
          w: 800, h: 800
        },
        {
          src: "spiderpunk-bucket-hat.jpg",
          alt: "White bucket hat on a pale blue background: the front reads ACROSS THE HOBARY DOOM over SPIDERVERSE in red arched lettering, with PUNK EDITION and a small red star below.",
          w: 800, h: 800
        },
        {
          src: "spiderpunk-tote-red.jpg",
          alt: "White tote bag flat on a grey surface: the bag reads ACROSS THE HOBARY DOOM over SPIDERVERSE in red arched lettering, with PUNK EDITION and a small red star below.",
          w: 800, h: 800
        },
        {
          src: "spiderpunk-tote-hanging.jpg",
          alt: "White tote bag hanging from a wooden wall hook on a pale wooden wall beside a leafy plant: the bag reads ACROSS THE HOBARY DOOM over SPIDERVERSE in yellow arched lettering, with PUNK EDITION below.",
          w: 800, h: 800
        },
        {
          src: "spiderpunk-tote-yellow.jpg",
          alt: "White tote bag flat on a grey surface: the bag reads ACROSS THE HOBARY DOOM over SPIDERVERSE in yellow arched lettering, with PUNK EDITION and a small yellow star below.",
          w: 800, h: 800
        },
        {
          src: "spiderpunk-collage-tote.jpg",
          alt: "White tote bag flat on a grey surface with a full colour SPIDERPUNK collage print: two masked Spider-Punk figures with a guitar, SPIDER PUNK type, DESIGNED BY EIGHTYNINE, a spider, arrows and the Spider-Verse logo.",
          w: 800, h: 800
        },
        {
          src: "spiderpunk-hoodie-back-collage.jpg",
          alt: "White hoodie on a wooden hanger in a room with warm light, seen from the back: the back print is a red and black SPIDERPUNK collage with two masked figures, a guitar, SPIDER PUNK type, DESIGNED BY EIGHTYNINE and the Spider-Verse logo.",
          w: 800, h: 800
        },
        {
          src: "spiderpunk-hoodie-front-yellow.jpg",
          alt: "White hoodie mockup on a blue sky background: the chest reads ACROSS THE HOBARY DOOM over SPIDERVERSE in yellow arched lettering, with PUNK EDITION and a small yellow star below.",
          w: 800, h: 800
        },
        {
          src: "lifeless-world-hoodie.jpg",
          alt: "White hoodie on a wooden hanger in a room with warm light, seen from the back: the back print reads LIFELESS WORLD over a grey weeping angel holding flowers, with the line BY ARIOCH ZEPHYR and a small credits block below.",
          w: 800, h: 800
        },
        {
          src: "orchery-campaign-striped-shirt.jpg",
          alt: "ORCHERY APPAREL campaign photo: a model sits on a white stool wearing a grey and white striped short-sleeve shirt over a white tee and jeans, with a silver watch and rings, on a white background scattered with grey spiky 3D shapes, and the ORCHERY APPAREL logo at the bottom.",
          w: 1600, h: 2000
        },
        {
          src: "spiderpunk-tee-red-closeup.jpg",
          alt: "Close-up of a white tee on a dark background: the chest reads ACROSS THE HOBARY DOOM over SPIDERVERSE in red arched lettering, with PUNK EDITION and a small red star below.",
          w: 800, h: 800
        },
        {
          src: "spiderpunk-tee-yellow-closeup.jpg",
          alt: "Close-up of a white tee on a dark background: the chest reads ACROSS THE HOBARY DOOM over SPIDERVERSE in yellow arched lettering, with PUNK EDITION and a small yellow star below.",
          w: 800, h: 800
        },
        {
          src: "spiderpunk-tee-worn-red.jpg",
          alt: "Model in a white SPIDERPUNK tee in daylight against a wall of grey concrete panels: the chest reads ACROSS THE HOBARY DOOM over SPIDERVERSE in red arched lettering, with PUNK EDITION and a small red star below.",
          w: 800, h: 800
        },
        {
          src: "spiderpunk-tee-worn-yellow.jpg",
          alt: "Model in a white SPIDERPUNK tee in daylight against a wall of grey concrete panels: the chest reads ACROSS THE HOBARY DOOM over SPIDERVERSE in yellow arched lettering, with PUNK EDITION and a small yellow star below.",
          w: 800, h: 800
        },
        {
          src: "spiderpunk-tee-worn-red-sun.jpg",
          alt: "Model in a white SPIDERPUNK tee in warm sunlight against a painted concrete wall: the chest reads ACROSS THE HOBARY DOOM over SPIDERVERSE in red arched lettering, with PUNK EDITION and a small red star below.",
          w: 800, h: 800
        },
        {
          src: "spiderpunk-mural.jpg",
          alt: "SPIDERPUNK wall mural: a wide concrete wall under a clear blue sky painted with ACROSS THE HOBARY DOOM, SPIDERVERSE in large red arched lettering and PUNK EDITION below, with a small person walking past on the pavement for scale.",
          w: 800, h: 800
        },
        {
          src: "orchery-campaign-cream-shirt.jpg",
          alt: "ORCHERY APPAREL campaign photo: close crop of a seated model in a cream floral short-sleeve shirt over a white tank and dark blue jeans, with a silver watch, rings and a turquoise ring, on a white background with the ORCHERY APPAREL logo on the right.",
          w: 1600, h: 2000
        },
        {
          src: "orchery-campaign-blue-shirt.jpg",
          alt: "ORCHERY APPAREL campaign photo: close crop of a model in a dusty blue short-sleeve shirt over a white ribbed tank, a black belt and blue jeans, with a silver watch, on a white background with the ORCHERY APPAREL logo on the right.",
          w: 1600, h: 2000
        },
        {
          src: "spiderpunk-board.jpg",
          alt: "Spider-Punk character board for Hobart Brown.",
          w: 1500, h: 1500
        },
        {
          src: "spiderpunk-lockup.jpg",
          alt: "Hand-lettered Spider-Punk lockup.",
          w: 1200, h: 1200
        }
      ]
    },
    {
      id: 'more',
      name: "More Works",
      subtitle: "Experiments & side projects",
      cover: {
        src: "the-end-black.jpg",
        alt: "THE END black poster: huge thick blobby letters spelling THE END with a silver shine on a dark crumpled black bag, with the small line THIS IS WHERE THE MOVIE ENDS below and a faint dark figure at the bottom.",
        w: 1600, h: 1600
      },
      images: [
        {
          src: "the-boxer.jpg",
          alt: "THE BOXER poster in purple and black: a hooded figure in a dark cloak stands over a glowing purple road, with the title THE BOXER in large white and purple letters and a boxer silhouette inside the word BOXER.",
          w: 756, h: 1344
        },
        {
          src: "ghoul-002-teal.jpg",
          alt: "GHOUL 002 teal poster: a Y2K collage with large 89 and GHOUL type, a figure with a halftone teal face and a chrome liquid splat over a shutter lattice, and the small words THEON, PSYCHOTIC, DISAPPEAR, SAKURA, ARONIA, MEDUSA, EDITVERSE, GXNG and KEN.",
          w: 1400, h: 1866
        },
        {
          src: "ghoul-002-brown.jpg",
          alt: "GHOUL 002 brown poster: a brown and cream Y2K collage with large 89 and GHOUL type, a pale figure with an iridescent colour splat over a shutter lattice, and the small words THEON, PSYCHOTIC, DISAPPEAR, SAKURA, ARONIA, MEDUSA, EDITVERSE, GXNG and KEN.",
          w: 1400, h: 1866
        },
        {
          src: "messed-up.jpg",
          alt: "MESSED UP black and white typographic poster: I'M NOT AVAILABLE in small outline letters at the top, MESSED UP in huge heavy black letters on a white band at the bottom, small stacked text on the left and a hand-drawn figure in the centre.",
          w: 1400, h: 1867
        },
        {
          src: "aronia-is-recruiting.jpg",
          alt: "ARONIA IS RECRUITING poster on a dark charcoal background: tall white lettering reading ARONIA IS RECRUITING over a bright purple circle, a classical marble bust and a pale anime-style girl on the right.",
          w: 1600, h: 1600
        },
        {
          src: "spy-family-peanuts.jpg",
          alt: "SPY×FAMILY × PEANUTS collage poster on crumpled white paper: SPY×FAMILY in huge black letters with Japanese text below, a peanut, Anya drawings in colour and black and white, a large hand-drawn Anya on the right, a pistol at the top right and the PEANUTS logo in yellow at the bottom left.",
          w: 1600, h: 2001
        },
        {
          src: "yor-forger-red.jpg",
          alt: "Yor Forger collage poster in red and black on pale grid paper: a hand-drawn Yor Forger in a red coat, red butterflies and daisies, a pistol, a knife and a magnifying glass, with the side text ASSASSIN, LOSYER, Save them please!, Killing! Spy? Dead? and i love this girl, Yor Forger in blackletter and the SPY×FAMILY logo.",
          w: 1600, h: 2001
        },
        {
          src: "yor-forger-sepia.jpg",
          alt: "Yor Forger collage poster in warm sepia on a pale beige page: the hand-drawn Yor Forger, butterflies and daisies, a pistol, a knife and a magnifying glass, with the side text ASSASSIN, LOSYER, Save them please!, Killing! Spy? Dead? and i love this girl, Yor Forger in blackletter and the SPY×FAMILY logo, all in brown tones.",
          w: 1600, h: 2001
        },
        {
          src: "the-end-black.jpg",
          alt: "THE END black poster: huge thick blobby letters spelling THE END with a silver shine on a dark crumpled black bag, with the small line THIS IS WHERE THE MOVIE ENDS below and a faint dark figure at the bottom.",
          w: 1600, h: 1600
        },
        {
          src: "eightynine-banner.jpg",
          alt: "EightyNine wide social banner on a dark textured background: a white strip with EightyNine in blackletter over a manga collage, a PARENTAL ADVISORY EXPLICIT CONTENT label on the left, a column of numbers, an ERROR! panel and manga eye panels on the right.",
          w: 1080, h: 608
        },
        {
          src: "brb-need-a-break.jpg",
          alt: "BRB NEED A BREAK? square poster: huge grey letters spelling BRB! over the word NEED A BREAK?, green and purple liquid splats, a dark figure in profile in the centre, FOR 2 YEARS at the right, a small text block, a purple car illustration and small brand marks along the bottom on a grey speckled background.",
          w: 1080, h: 1080
        },
        {
          src: "elite-ghoul.jpg",
          alt: "ELITE GHOUL Ayanokoji poster: a masked anime figure with white hair, one purple eye and a toothy grin, in a black vest and white shirt with purple tentacles and white flowers around him on a white background, above a purple strip reading ELITE GHOUL, 21.11.22 and AYANOKOJI with small brand marks.",
          w: 1080, h: 1350
        }
      ]
    }
  ]
};
