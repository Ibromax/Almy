import { asset, publicFile } from '@/lib/assets'

export type Artist = {
  id: string
  name: string
  portrait: string
  base: string
  role: string
  bio: string
  background: string
  genres: string[]
  influences: string[]
  highlights: string[]
  accent: string
}

export type Track = {
  id: string
  number: string
  title: string
  artistId: string
  album: string
  release: string
  genre: string
  /** Short label shown on orbit cards, e.g. "Upbeat / MIX" */
  cardLabel: string
  mood: string
  tagline: string
  /** Base file name in public/assets (png + webp variants) */
  cover: string
  audio: string
  audioCredit: string
  /** Seconds of the hosted clip; the live value from the audio element wins once loaded */
  duration: number
  keywords: string[]
  lead: string
  story: { label: string; title: string; body: string }[]
  artwork: {
    headline: string
    identity: string
    interpretation: string
    inspiration: string
    connection: string
    palette: { name: string; hex: string }[]
  }
  related: string[]
}

// 2:45 excerpts of the SoundHelix example songs (soundhelix.com), hosted locally for reliable playback.
const soundHelix = (n: number) => publicFile(`audio/soundhelix-${n}.mp3`)
const SOUNDHELIX_CREDIT = 'Sample audio: excerpt of SoundHelix example song'

export const artists: Artist[] = [
  {
    id: 'ama-sol',
    name: 'Ama Sol',
    portrait: asset('artists/artist-1.webp'),
    base: 'Writes from a sunlit kitchen studio',
    role: 'Singer-songwriter',
    bio: 'Ama Sol writes songs for the in-between minutes of a day — the walk to the bus, the kettle coming to a boil, the second before you decide to dance anyway. Her melodies are bright without being careless, and her arrangements leave room for you to hum along.',
    background:
      'She grew up between choir rehearsals and a parent’s crate of highlife records, then spent years writing toplines for other artists before stepping out with her own voice. Her process starts with a voice memo and a single feeling she wants to bottle.',
    genres: ['Upbeat pop', 'Afro-soul', 'Feel-good'],
    influences: ['Highlife guitar lines', 'Gospel harmonies', 'Sunday radio pop', 'Open-window summers'],
    highlights: [
      'Curates the Almy feel-good mixes',
      'Builds every arrangement around one hummable hook',
      'Records vocals in the morning, “while the light is honest”',
    ],
    accent: '#f9cf47',
  },
  {
    id: 'kenji-hale',
    name: 'Kenji Hale',
    portrait: asset('artists/artist-2.webp'),
    base: 'Produces from a rooftop studio after dark',
    role: 'Producer & beatmaker',
    bio: 'Kenji Hale makes music for the hours when the city exhales. His productions are slow-burning and warm, built from soft drums, tape-saturated keys and space you can actually breathe in.',
    background:
      'A former session keyboardist, Kenji learned to produce by rebuilding late-night soul records from memory. He still tracks most parts live and keeps the small imperfections that make a groove feel human.',
    genres: ['Neo-soul', 'Downtempo', 'Chill'],
    influences: ['Late-night soul radio', 'Tape echo', 'Jazz chord voicings', 'City lights from a rooftop'],
    highlights: [
      'Shapes the Almy after-dark and focus mixes',
      'Records keys to tape before anything else',
      'Mixes every track at low volume first, “so it works at 1am”',
    ],
    accent: '#e8ebcd',
  },
  {
    id: 'mira-vale',
    name: 'Mira Vale',
    portrait: asset('artists/artist-3.webp'),
    base: 'Writes on a beach guitar, wherever the tide is',
    role: 'Acoustic guitarist & songwriter',
    bio: 'Mira Vale plays the kind of acoustic music that makes a room slow down. Fingerpicked guitar, close-mic’d breaths and gentle harmonies — songs that feel like a long, unhurried conversation with a friend.',
    background:
      'She started busking with a borrowed guitar and learned to hold a crowd’s attention with very little. Her recordings keep that intimacy: one microphone, one take where possible, and the sound of the room left in.',
    genres: ['Acoustic', 'Folk-pop', 'Singer-songwriter'],
    influences: ['Open tunings', 'Seaside towns out of season', 'Kitchen-table harmonies', 'Letters written by hand'],
    highlights: [
      'Guides the Almy slow-Sunday and together mixes',
      'Tracks guitar and voice in a single pass when possible',
      'Keeps the room sound in every recording',
    ],
    accent: '#f2d5c7',
  },
  {
    id: 'rafa-montes',
    name: 'Rafa Montes',
    portrait: asset('artists/artist-4.webp'),
    base: 'Writes on the road between shows',
    role: 'Indie frontman',
    bio: 'Rafa Montes fronts songs built for windows-down driving: chiming guitars, a steady kick drum and choruses that open up like a highway after the last town. His music is about leaving, and about wanting to.',
    background:
      'Raised on long family drives and whatever cassette was stuck in the car stereo, Rafa writes in motion — lyrics on receipts, melodies recorded at gas stations. The band records live in one room to keep the momentum.',
    genres: ['Indie rock', 'Heartland', 'Road-trip pop'],
    influences: ['Car-stereo cassettes', 'Desert highways', 'Jangle guitars', 'Late-summer nostalgia'],
    highlights: [
      'Leads the Almy open-road mixes',
      'Records the band live in a single room',
      'Writes most lyrics between two towns',
    ],
    accent: '#ef5a32',
  },
]

export const tracks: Track[] = [
  {
    id: 'a-little-sunshine',
    number: '01',
    title: 'A little sunshine',
    artistId: 'ama-sol',
    album: 'Almy Feel-Good Sessions',
    release: 'Almy original mix',
    genre: 'Upbeat',
    cardLabel: 'Upbeat / MIX',
    mood: 'Upbeat · Bright · All-day joy',
    tagline: 'YOUR FEEL-GOOD MIX',
    cover: 'b0866',
    audio: soundHelix(1),
    audioCredit: `${SOUNDHELIX_CREDIT} 1`,
    duration: 165,
    keywords: ['MORE SUNSHINE', 'MORE YOU', 'ALL-DAY JOY', 'PRESS PLAY'],
    lead: 'A bright, sun-warmed mix for the moments that deserve a soundtrack — the first coffee, the open window, the walk you decided to take the long way.',
    story: [
      { label: 'Inspiration', title: 'A marigold on the windowsill', body: 'The mix began with a single image: a flower turning toward morning light. Every track was chosen because it does the same thing to a mood — it turns it toward something warmer.' },
      { label: 'Message', title: 'Joy is allowed to be small', body: 'You don’t need a big occasion to feel good. A little sunshine is about noticing the ordinary bright spots and letting them count.' },
      { label: 'Emotions', title: 'Light, buoyant, quietly confident', body: 'Expect skipping rhythms, open major chords and vocals that smile while they sing. It lifts without shouting.' },
      { label: 'Themes', title: 'Mornings, momentum, main-character moments', body: 'Fresh starts, everyday rituals and the small courage it takes to dance in the kitchen when nobody asked you to.' },
      { label: 'Take away', title: 'Carry the light with you', body: 'Press play before the day decides your mood for you. Let it set the tempo instead.' },
    ],
    artwork: {
      headline: 'Painted in marigold and morning light.',
      identity: 'A marigold in full bloom, set against a warm, sun-bleached yellow with a vinyl record half-hidden behind it — the cover reads like a still life of a good morning.',
      interpretation: 'The flower is the listener: open, facing the light. The record behind it is the soundtrack quietly doing its work.',
      inspiration: 'Seventies sleeve photography, kitchen windowsills and the saturated palette of late spring.',
      connection: 'Like the music, the image is warm and immediate. Nothing in it is complicated — it simply feels good to look at.',
      palette: [
        { name: 'Marigold', hex: '#ef5a32' },
        { name: 'Sunbeam', hex: '#f9cf47' },
        { name: 'Cream', hex: '#fff9ed' },
        { name: 'Vinyl', hex: '#23291f' },
      ],
    },
    related: ['golden-hour', 'better-together', 'open-road'],
  },
  {
    id: 'after-hours',
    number: '02',
    title: 'After hours',
    artistId: 'kenji-hale',
    album: 'Rooftop Tapes',
    release: 'Almy original mix',
    genre: 'Soul',
    cardLabel: 'Soul / MIX',
    mood: 'Warm · Nocturnal · Slow-burning',
    tagline: 'YOUR AFTER-DARK MIX',
    cover: 'f8d2c',
    audio: soundHelix(2),
    audioCredit: `${SOUNDHELIX_CREDIT} 2`,
    duration: 165,
    keywords: ['AFTER HOURS', 'CITY LIGHTS', 'SLOW BURN', 'STAY UP'],
    lead: 'Velvet keys, soft drums and a city that won’t quite go to sleep. After hours is for the stretch of night when the world goes quiet and your thoughts get louder.',
    story: [
      { label: 'Inspiration', title: 'A rooftop at the end of the day', body: 'Shaped by the view from a rooftop as the sun drops behind the skyline and the windows start to glow, one by one.' },
      { label: 'Message', title: 'Rest is not the same as stopping', body: 'The late hours can be gentle. This mix makes room to unwind without switching off entirely.' },
      { label: 'Emotions', title: 'Reflective, warm, a little wistful', body: 'Low-end warmth and lazy grooves meet chord changes that ache just enough.' },
      { label: 'Themes', title: 'Solitude, city nights, slow conversations', body: 'Long drives home, late messages and that particular calm of being the last one awake.' },
      { label: 'Take away', title: 'Let the night be yours', body: 'Turn the lights low and the volume lower. The best part of the day might be the end of it.' },
    ],
    artwork: {
      headline: 'A skyline holding its breath.',
      identity: 'A violet city at dusk with a low red sun and a lone figure on a rooftop — the image is all silhouette and glow.',
      interpretation: 'The figure is small against the city, but not lost in it. It’s a portrait of being alone and content.',
      inspiration: 'Neon-noir film stills, synth-era record sleeves and long exposures of wet streets.',
      connection: 'Deep purples mirror the music’s low, warm register; the red sun is the one bright melody line cutting through.',
      palette: [
        { name: 'Dusk violet', hex: '#3b2a6b' },
        { name: 'Red sun', hex: '#ef5a32' },
        { name: 'Neon blue', hex: '#3a6fd8' },
        { name: 'Night', hex: '#151a12' },
      ],
    },
    related: ['soft-focus', 'sunday-slow', 'golden-hour'],
  },
  {
    id: 'soft-focus',
    number: '03',
    title: 'Soft focus',
    artistId: 'kenji-hale',
    album: 'Rooftop Tapes',
    release: 'Almy original mix',
    genre: 'Chill',
    cardLabel: 'Chill / MIX',
    mood: 'Calm · Green · Deep focus',
    tagline: 'YOUR FOCUS MIX',
    cover: '16d7f',
    audio: soundHelix(3),
    audioCredit: `${SOUNDHELIX_CREDIT} 3`,
    duration: 165,
    keywords: ['SOFT FOCUS', 'DEEP BREATH', 'STAY PRESENT', 'GROW SLOW'],
    lead: 'A steady, leafy hush for deep work and slow reading. Soft focus keeps the edges of the day blurred so the thing in front of you can come into view.',
    story: [
      { label: 'Inspiration', title: 'Rain on a monstera leaf', body: 'Built around the sound and stillness of a greenhouse after rain — everything damp, green and quietly growing.' },
      { label: 'Message', title: 'Attention is a kind of care', body: 'Focus doesn’t have to be intense. It can be soft, patient and kind to yourself.' },
      { label: 'Emotions', title: 'Grounded, unhurried, clear', body: 'Repetitive patterns and gentle textures give the mind something to rest on while it works.' },
      { label: 'Themes', title: 'Growth, patience, presence', body: 'Small progress, steady rhythms and the satisfaction of doing one thing well.' },
      { label: 'Take away', title: 'One thing at a time', body: 'Pick a task, press play and let the music hold the space around it.' },
    ],
    artwork: {
      headline: 'Close enough to see the dew.',
      identity: 'A macro photograph of a monstera leaf beaded with water, lit from the side so every vein glows.',
      interpretation: 'Zooming in until the world becomes texture — exactly what deep focus feels like.',
      inspiration: 'Botanical photography, greenhouse mornings and Japanese ideas of quiet attention.',
      connection: 'Layered greens echo the mix’s layered, low-contrast sound; the water droplets are the small, bright details you only notice when you slow down.',
      palette: [
        { name: 'Monstera', hex: '#2f4a2a' },
        { name: 'Fern', hex: '#64705a' },
        { name: 'Dew', hex: '#e8ebcd' },
        { name: 'Soil', hex: '#23291f' },
      ],
    },
    related: ['after-hours', 'sunday-slow', 'better-together'],
  },
  {
    id: 'open-road',
    number: '04',
    title: 'Open road',
    artistId: 'rafa-montes',
    album: 'Mile Markers',
    release: 'Almy original mix',
    genre: 'Indie',
    cardLabel: 'Indie / MIX',
    mood: 'Free · Sun-bleached · Windows down',
    tagline: 'YOUR ROAD-TRIP MIX',
    cover: '30078',
    audio: soundHelix(4),
    audioCredit: `${SOUNDHELIX_CREDIT} 4`,
    duration: 165,
    keywords: ['OPEN ROAD', 'WINDOWS DOWN', 'KEEP DRIVING', 'NO MAP'],
    lead: 'Chiming guitars and a kick drum that keeps pace with the white lines. Open road is for leaving town, even if it’s only in your head.',
    story: [
      { label: 'Inspiration', title: 'A red car on a canyon highway', body: 'The mix started on a desert road with nothing ahead but rock, sky and the next song on the stereo.' },
      { label: 'Message', title: 'You can always go somewhere new', body: 'Freedom isn’t always a destination. Sometimes it’s just the feeling of moving forward.' },
      { label: 'Emotions', title: 'Restless, hopeful, wide open', body: 'Driving rhythms, big skies of reverb and choruses built to be sung badly and loudly.' },
      { label: 'Themes', title: 'Escape, adventure, nostalgia', body: 'Summer jobs, long weekends, old friends in the back seat and towns you only pass through once.' },
      { label: 'Take away', title: 'Take the long way', body: 'Wherever you’re going today, give yourself one more song before you arrive.' },
    ],
    artwork: {
      headline: 'Red paint, red rock, blue sky.',
      identity: 'A cherry-red classic car on a winding canyon road, framed by terracotta cliffs under a bright blue sky.',
      interpretation: 'The car is small and the landscape is huge — the image is about how good it feels to be dwarfed by possibility.',
      inspiration: 'Seventies travel postcards, road movies and the faded colour of old Kodachrome slides.',
      connection: 'Warm reds and wide blues match the mix’s balance of grit and openness — guitars like dust, choruses like sky.',
      palette: [
        { name: 'Cherry', hex: '#c8341f' },
        { name: 'Canyon', hex: '#c46a3a' },
        { name: 'Big sky', hex: '#3d8ed1' },
        { name: 'Asphalt', hex: '#3a3a36' },
      ],
    },
    related: ['golden-hour', 'a-little-sunshine', 'after-hours'],
  },
  {
    id: 'sunday-slow',
    number: '05',
    title: 'Sunday slow',
    artistId: 'mira-vale',
    album: 'Low Tide Letters',
    release: 'Almy original mix',
    genre: 'Acoustic',
    cardLabel: 'Acoustic / MIX',
    mood: 'Gentle · Golden · Do-nothing day',
    tagline: 'YOUR SLOW-SUNDAY MIX',
    cover: '3aca1',
    audio: soundHelix(6),
    audioCredit: `${SOUNDHELIX_CREDIT} 6`,
    duration: 165,
    keywords: ['SUNDAY SLOW', 'LOW TIDE', 'NO PLANS', 'BREATHE OUT'],
    lead: 'Fingerpicked guitars and a setting sun over the water. Sunday slow is permission to do nothing in particular, beautifully.',
    story: [
      { label: 'Inspiration', title: 'Swimmers at sunset', body: 'Two figures in the sea as the sun melts into the horizon — the whole mix tries to hold that one unhurried evening.' },
      { label: 'Message', title: 'Slowness is a skill', body: 'In a fast week, choosing to slow down is a small act of rebellion. This mix is your accomplice.' },
      { label: 'Emotions', title: 'Tender, content, sun-drowsy', body: 'Close-mic’d guitars, soft harmonies and the occasional sound of the room breathing.' },
      { label: 'Themes', title: 'Rest, ritual, the end of summer', body: 'Long breakfasts, unfinished books and the soft melancholy of a weekend almost over.' },
      { label: 'Take away', title: 'Leave the day unplanned', body: 'Put this on, put your phone face down, and let the afternoon go wherever it wants.' },
    ],
    artwork: {
      headline: 'The sun, dissolving into the sea.',
      identity: 'A pink and tangerine sunset over gentle surf, with two swimmers floating in the reflected light.',
      interpretation: 'The swimmers aren’t going anywhere. They’re simply in it — which is the whole point of a slow Sunday.',
      inspiration: 'Summer holiday photographs, pastel risograph prints and the light at the very end of the day.',
      connection: 'Soft gradients mirror the mix’s gentle dynamics: nothing sudden, everything fading in and out like the tide.',
      palette: [
        { name: 'Tangerine', hex: '#f08a4b' },
        { name: 'Rose tide', hex: '#d9708f' },
        { name: 'Blush', hex: '#f2d5c7' },
        { name: 'Sea dusk', hex: '#5a4a7a' },
      ],
    },
    related: ['better-together', 'soft-focus', 'a-little-sunshine'],
  },
  {
    id: 'golden-hour',
    number: '06',
    title: 'Golden hour',
    artistId: 'ama-sol',
    album: 'Almy Feel-Good Sessions',
    release: 'Almy original mix',
    genre: 'Feel-good',
    cardLabel: 'Feel-good / MIX',
    mood: 'Radiant · Joyful · Turn it up',
    tagline: 'YOUR GOLDEN-HOUR MIX',
    cover: 'f8a96',
    audio: soundHelix(8),
    audioCredit: `${SOUNDHELIX_CREDIT} 8`,
    duration: 165,
    keywords: ['GOLDEN HOUR', 'FEEL EVERYTHING', 'TURN IT UP', 'MORE JOY'],
    lead: 'Headphones on, eyes closed, arms up. Golden hour is the mix for when one good song makes the whole room glow.',
    story: [
      { label: 'Inspiration', title: 'Dancing like nobody’s scheduled you', body: 'The mix is built around the cover image — a pure, unselfconscious moment of joy inside a song.' },
      { label: 'Message', title: 'Feel everything, out loud', body: 'Joy is better when it isn’t edited. This mix is an invitation to let go a little.' },
      { label: 'Emotions', title: 'Euphoric, warm, magnetic', body: 'Bright brass, bouncing basslines and hooks that land exactly when you need them.' },
      { label: 'Themes', title: 'Celebration, self-expression, release', body: 'Getting ready, dancing alone, singing into a hairbrush — the private parties that keep us going.' },
      { label: 'Take away', title: 'Turn the moment up', body: 'If it feels good, play it again. That’s the only rule here.' },
    ],
    artwork: {
      headline: 'Joy in every beat.',
      identity: 'A woman in a red shirt and yellow headphones, mid-dance, against swirling orange ribbons, starbursts and a vinyl record.',
      interpretation: 'The collage breaks out of its frame the same way joy does — ribbons and stars spill over the edges of the arch.',
      inspiration: 'Seventies soul posters, paper-cut collage and the Almy palette at full saturation.',
      connection: 'It’s the purest expression of the Almy identity: coral, sun yellow and a person completely inside the music.',
      palette: [
        { name: 'Coral', hex: '#ef5a32' },
        { name: 'Sun', hex: '#f9cf47' },
        { name: 'Ribbon', hex: '#f08a2c' },
        { name: 'Vinyl', hex: '#23291f' },
      ],
    },
    related: ['a-little-sunshine', 'open-road', 'better-together'],
  },
  {
    id: 'better-together',
    number: '07',
    title: 'Better together',
    artistId: 'mira-vale',
    album: 'Low Tide Letters',
    release: 'Almy original mix',
    genre: 'Friends',
    cardLabel: 'Friends / MIX',
    mood: 'Shared · Easy · Sunny laughs',
    tagline: 'YOUR FRIENDS MIX',
    cover: '341f4',
    audio: soundHelix(10),
    audioCredit: `${SOUNDHELIX_CREDIT} 10`,
    duration: 165,
    keywords: ['BETTER TOGETHER', 'SHARE THE AUX', 'GOOD COMPANY', 'ONE MORE SONG'],
    lead: 'Two pairs of headphones, one shared feeling. Better together is the mix for rooftops, road trips and friends who know every word.',
    story: [
      { label: 'Inspiration', title: 'Laughing on a rooftop', body: 'Built from the energy of two friends listening to the same song at the same time and catching each other’s eye at the chorus.' },
      { label: 'Message', title: 'Music brings us together', body: 'The best songs are the ones you get to share. This mix is made to be passed around.' },
      { label: 'Emotions', title: 'Warm, playful, belonging', body: 'Group vocals, handclaps and easy grooves that make conversation feel like part of the song.' },
      { label: 'Themes', title: 'Friendship, connection, shared memory', body: 'Inside jokes, long summers and the playlists that become the soundtrack of a friendship.' },
      { label: 'Take away', title: 'Send it to someone', body: 'Press play, then pass it on. Good music is better with good company.' },
    ],
    artwork: {
      headline: 'Two headphones, one chorus.',
      identity: 'Two friends in cream headphones laughing on a sunny rooftop, wrapped in rust, cream and terracotta tones.',
      interpretation: 'They’re listening separately but feeling the same thing — the image captures music as connection.',
      inspiration: 'Candid film photography, city rooftops and the warmth of late-afternoon hangouts.',
      connection: 'The soft, shared warmth of the palette mirrors the mix’s easy, communal sound.',
      palette: [
        { name: 'Rust knit', hex: '#d0642b' },
        { name: 'Terracotta', hex: '#e8875f' },
        { name: 'Cream', hex: '#fff9ed' },
        { name: 'Sky', hex: '#a9c4d6' },
      ],
    },
    related: ['a-little-sunshine', 'sunday-slow', 'golden-hour'],
  },
]

export const getTrack = (id: string | undefined) => tracks.find((t) => t.id === id)
export const getArtist = (id: string) => artists.find((a) => a.id === id)!
export const tracksByArtist = (artistId: string) => tracks.filter((t) => t.artistId === artistId)

export const coverSrc = (track: Track) => ({ png: asset(`${track.cover}.png`), webp: asset(`${track.cover}.webp`) })

export const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}
