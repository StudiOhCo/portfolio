// Images load from the current site for now. Copy them into src/images before studi-oh.co is replaced.
const I = 'https://studi-oh.co/images/';
export default {
  slug: 'a-tavola',
  title: 'A Tavola',
  tags: ['Branding', 'Photography', 'Website', 'Social media'],
  intro: [
    'A Tavola is a vibrant, laid-back Italian bar in the Algarve, Portugal, focused on bringing people together through food and community.',
    'The challenge was to create a playful, hand-drawn look that still felt cohesive and professional, balancing whimsy with modern appeal.',
  ],
  credits: [['Design', 'Studioh!'], ['Photography', 'Studioh!']],
  // c = grid columns (start/end, 12 columns), r = crop ratio, p = crop position
  rows: [
    [{ img: 'https://cdn.prod.website-files.com/697a3f6070575691fa3f4bad/697ba038307ab54faa7cc096_atavola-003.jpg', alt: 'The bar’s street front with an orange and white striped awning reading Bar A Tavola', c: '1/13', r: '1641/1109', first: true }],
    'info',
    [{ text: 'Antipasti, catering, events and take out: one relaxed table, wherever it is set.', c: '1/5' },
     { img: I + 'a-tavola-033.webp', alt: 'Rosé being poured over a blue checked tablecloth with asparagus, burrata and olives', c: '7/13', r: '2/3' }],
    [{ img: I + 'a-tavola-logo.webp', alt: 'A Tavola wordmark in cream on deep blue', c: '1/13', r: '3000/2121' }],
    [{ img: I + 'atavola-winebag.webp', alt: 'Blue wine carrier with a hand-drawn bottle', c: '1/6', r: '2/3' },
     { img: I + 'atavola-hoodie.webp', alt: 'Cream hoodie with a moka pot pouring coffee into a cup', c: '7/13', r: '3/2', text: 'Bottles, cutlery and coffee pots are drawn by hand, in one loose line that never tries to be perfect.' }],
    [{ img: I + 'Paper-Food-Bag-Mockup.webp', alt: 'Overlapping paper food bags printed with a blue fork and knife', c: '1/13', r: '3/2' }],
    [{ img: I + 'a-tavola-136.webp', alt: 'A hand sticking a blue A Tavola sticker onto white tiles', c: '1/4', r: '1/1', p: '50% 42%', text: 'Stickers and stories carry the same drawings from the street to the screen.' },
     { img: I + 'Portfolio_Seuling-8.gif', alt: 'Animated social media stories with hands holding a fork, a moka pot and a tray', c: '5/13', r: '16/9' }],
    [{ img: I + 'atavola-businesscard.webp', alt: 'Blue business card with line-drawn cutlery', c: '1/5', r: '1038/1621' },
     { img: I + 'atavola-bag.webp', alt: 'Canvas bag with a bottle and glass, hanging from a red chair', c: '5/9', r: '1038/1621' },
     { text: 'Two colours do most of the work: a bright Mediterranean blue and a warm cream.', c: '10/13' }],
    [{ text: 'The website keeps the same calm rhythm, with the food doing the talking.', c: '1/4' },
     { video: 'https://studi-oh.co/videos/Bildschirmaufnahme-2024-06-20-um-18-transcode.mp4', alt: 'Screen recording of the A Tavola website', c: '5/13', r: '1184/720' }],
    [{ img: I + 'a-tavola-099.webp', alt: 'Hands pulling apart a focaccia sandwich with mortadella, rocket and pistachio', c: '1/13', r: '3/2', p: '50% 32%' }],
  ],
};
