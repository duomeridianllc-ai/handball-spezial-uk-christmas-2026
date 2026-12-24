// Copy and media for the UK edition. Each story has a stable fragment identifier.
// Internal references for editorial checks only.
const sources = {
  // Offer and product exclusions checked on 24 December 2026. Product URLs are in media/uk.json.
  range: ['adidas UK Spezial collection', 'https://www.adidas.co.uk/spezial'],
  winter: ['adidas UK Winter Sale', 'https://www.adidas.co.uk/outlet'],
  vouchers: ['adidas UK voucher and bundle guidance', 'https://www.adidas.co.uk/help/vouchers-gift-cards/how-do-i-use-my-voucher'],
  returns: ['adidas UK returns and refunds', 'https://www.adidas.co.uk/help/returns-refunds'],
  archive: ['adidas Originals archive', 'https://www.adidas.co.uk/go/campaign/originals/archive/spezial'],
  gq: ['British GQ', 'https://www.gq-magazine.co.uk/article/maharishi-adidas-handball-spezial-core-black-2023'],
  independent: ['The Independent', 'https://www.independent.co.uk/news/media/press/all-together-then-how-the-fanzine-the-end-gave-liverpool-its-voice-6256353.html'],
  care: ['Clarks’ guide to caring for suede', 'https://www.clarks.com/en-gb/editorial/suede-shoe-care'],
  results: ['Adidas third-quarter results for 2026', 'https://company.adidas.com/en/media/press-releases/adidas-achieves-record-results-in-the-third-quarter-of-2026-and-increases-full-year-profit-outlook']
}
const images = {
  stands: ['Dark blue trainers on concrete steps next to a row of red stadium seats', 'The Night Indigo pair on the steps of a stand.', '50% 100%'],
  hero: ['One grey suede trainer propped against the gum sole of the other', 'Grey Strata pairs soft grey suede with off-white stripes and a gum sole.', '50% 69%'],
  turnstile: ['Green trainers alongside black and white pairs at a crowd barrier', 'A modern take on matchday colours, pictured on the approach to a ground.', '50% 88%'],
  street: ['A person walking past shutters in black trainers with red stripes', 'A dark upper picks up the red of the stripes as the foot turns.', '50% 97%'],
  fence: ['White and navy trainers with white socks beside a brick wall', 'White trainers and navy stripes against the brickwork outside a ground.', '50% 100%'],
  steps: ['A seated model wearing pale green trainers and striped socks', 'A pale green upper and white stripes in the Magic Lime film.', '50% 100%'],
  laces: ['A pair of grey trainers, one viewed from above and the other from the side', 'The suede on the toe and the rubber around the sole need different care.', '50% 49%'],
  red: ['Burgundy trainer with cream stripes and a gum sole', 'Shadow Red looks closer to burgundy than scarlet. The cream stripes pick out the heel tab.', '50% 64%'],
  black: ['Black laces and the rounded toe of a Core Black trainer seen from above', 'The UK size is printed inside the shoe. Check the label on a pair that still fits.', '50% 48%'],
  check: ['Fine checks beneath the bronze stripes of a khaki trainer', 'The checks on Khaki Three are easiest to see around the toe.', '50% 65%'],
  club: ['White Liverpool FC trainer with red stripes and a gum sole', 'The red stripes on this Liverpool FC edition put club colours in plain sight.', '50% 64%']
}
const stories = [
  {id:'story', section:'Culture', image:'stands',
   title:'How a handball shoe found a home on Britain’s terraces',
   deck:'The adidas Handball Spezial was designed for a polished court. So how did it end up on the concrete steps of football grounds?',
   body:[
    'The clue is underneath. Turn a Handball Spezial over and the first thing you see is a broad expanse of gum rubber. It was designed to grip an indoor floor when a player changed direction at speed.',
    'The football supporters who took a shine to it had a different use for a pair of trainers. On a Saturday afternoon, the right shoes could tell the person next to you where you had been.',
    {h:'A shoe for a different sport'},
    'Adidas introduced the Handball Spezial in 1979. The original combined a suede upper with a low sole, keeping the foot close to the court.',
    {photo:'hero', product:'hero'},
    'By the mid-1980s, the shoe was already being worn at football grounds. It was part of a wider interest in continental sportswear. Supporters travelling abroad for European ties could bring back a pair that was difficult to find in their local shops.',
    {h:'What survived the trip'},
    'Put the grey pair above next to a navy one and look past the stripes. The shallow curve at the toe and the thin strip of rubber along the side are the features they share. On the original shoe, both belonged to the business of playing handball.',
    'At Christmas, that history gives a familiar present an extra layer. For someone who remembers the scramble to find a particular pair, the sight of a gum sole under the wrapping paper might bring back a whole away day.',
    {offer:{
      heading:'Who would you give the second pair to?',
      text:'Perhaps it’s the person who took you to your first match. The idea behind our Christmas banner is that you’d buy one pair of Handball Spezial trainers and get a second pair free. One box would go under the tree. The other would be yours.',
      question:'What happens if I tap the banner?',
      answer:'It takes you straight to the Spezial collection on adidas UK. The link doesn’t add a pair to your bag or apply a discount. Look for an offer on the retailer’s own site before you order.'
    }}
   ],next:'terraces'},
  {id:'details',section:'Christmas',image:'hero',
   title:'Buying trainers as a surprise? Start by the front door',
   deck:'An old pair can tell you more about someone’s taste than a Christmas wish list. Here are three things worth checking.',
   body:[
    'The smartest pair in the hall might be the one that pinches. Look instead for the shoes with a worn heel, a crease across the toe and laces that have been threaded back through more than once.',
    {h:'Read the right number'},
    'Look for the UK marking on the label inside a pair they still wear. A single label can carry several different sizes. Note the make and model as well as the number, especially if you are switching between brands.',
    {photo:'black',product:'black'},
    'For the Grey Strata Handball Spezial, adidas UK suggests starting with the wearer’s usual size. That is a guide for this particular shoe. It cannot tell you whether the toe feels too narrow or the heel slips.',
    {offer:{
      heading:'Could you choose two different sizes?',
      text:'Say you wear a UK 8 and the person you’re buying for takes a 5½. It’s still an open question whether you could mix sizes. If you’re shopping for two, check the fit advice for each pair and make a note of both UK sizes before you order.',
      question:'Would the grey pair pictured here qualify?',
      answer:'Adidas UK currently excludes Grey Strata (KZ6705) from all promotions, even if both sizes are in stock.'
    }},
    {h:'Find the detail they keep choosing'},
    'If three very different pairs all have a dark sole, that may be the detail worth repeating. Check the colour of the laces and the heel tab before choosing a brighter upper.',
    {h:'Leave room to change their mind'},
    'Ask for a gift receipt and check when the returns period ends. Keep the box and tags, and suggest trying them on indoors before the Boxing Day walk. The surprise is worth saving, but so is the chance to swap a half size.'
   ],next:'colour'},
  {id:'business',section:'Business',image:'street',
   title:'What record sales at Adidas tell us about the Spezial',
   deck:'The sportswear company reported its biggest quarter yet. Its figures leave one question about the trainers unanswered.',
   body:[
    'Adidas took €7.25bn in worldwide sales in the third quarter of 2026, up from €6.63bn in the same period a year earlier. The company described the result as a quarterly record.',
    {chart:true},
    'That is an increase of €622m across the group. The reported rise rounds to 9%. Excluding the effect of exchange rates, the company puts growth at 7%. Those figures measure the same period on different bases.',
    {h:'Where does the Handball Spezial fit in?'},
    'Adidas highlighted new versions of the Handball Spezial and Samba, including designs with double laces.',
    'It did not give a separate UK sales figure for the Handball Spezial. The group total covers clothing, accessories and other footwear around the world. It cannot tell us how many pairs of this particular trainer went into British shopping bags.',
    {offer:{
      heading:'What has Adidas actually announced?',
      text:'The UK winter sale includes reductions on individual pairs. With two for one, you’d take home two pairs and pay for one. The company’s quarterly results make no link between its sales record and a Christmas giveaway.',
      question:'How would I spot the saving in my bag?',
      answer:'Check the order summary before paying. For two identical pairs, the total for the trainers after a two-for-one discount should match the cost of a single pair. Check delivery charges separately.'
    }}
   ],next:'story'},
  {id:'terraces',section:'Football',image:'turnstile',
   title:'The Liverpool fans who went to Paris in search of trainers',
   deck:'Liverpool were playing Real Madrid in a European Cup final. Peter Hooton and his friends also had some shopping to do.',
   body:[
    'A trip to Paris in 1981 offered Liverpool supporters two possibilities. They could see their team play Real Madrid in the European Cup final and, if they knew where to look, come home with a pair of trainers their friends had never seen.',
    'Peter Hooton, later the lead singer of The Farm, recalled the trip. He and his friends spent time searching for unusual adidas shoes while the Louvre and Versailles went unvisited.',
    {h:'News travelled by word of mouth'},
    'Back in Liverpool, Hooton helped turn that eye for detail into a fanzine. The first issue of <i>The End</i> appeared in September 1981. Its writers followed music, football and the unwritten rules of what to wear, often taking the mickey out of all three.',
    {photo:'club',product:'club'},
    'The friends were looking for an elusive shop they believed held a stock of rare adidas trainers. Hooton later came to doubt the place even existed. His account leaves the exact model a mystery.',
    'Today a supporter can choose a pair that carries the club’s colours from the start. The white and red Liverpool edition above leaves rather less for the next person on the terrace to work out.',
    {offer:{
      heading:'Would the Liverpool edition count?',
      text:'Imagine turning up at Anfield in the same white and red trainers as the mate who sits next to you. There’s a catch, though. Adidas UK excludes the Liverpool FC Handball Spezial from some promotions. You’d need to see this edition listed among the eligible pairs.',
      question:'How can I tell which edition I’m looking at?',
      answer:'Look for product code KI5241 on the Liverpool FC pair pictured above. A white trainer with red stripes can look much the same in a small photograph. The code identifies the exact version, so you can check the exclusions for that shoe.'
    }}
   ],next:'story'},
  {id:'colour',section:'Style',image:'red',
   title:'What you miss when you choose trainers by colour alone',
   deck:'A bold stripe or a fine check? The differences between two pairs are easier to spot up close.',
   body:[
    'Take the Khaki Three pair below. Stand a few paces back and it is the three bronze stripes that catch the eye. Up close, a much finer grid runs across the fabric between them. It gives the shoe the look of a checked shirt seen under a plain jacket.',
    {photo:'check',product:'check'},
    {h:'A different sort of contrast'},
    'Shadow Red works the other way round. There is little pattern to pick out on the upper. It is the gap between the deep burgundy and the pale cream that makes the stripes easy to see across a room.',
    {offer:{
      heading:'Could you mix checks and stripes?',
      text:'Imagine keeping Shadow Red and wrapping up Khaki Three. The two pairs share a name, but adidas UK flags some promotional exclusions on the checked pair. There’s no confirmation that you could choose one of each under a two-for-one offer.',
      question:'Which details should I compare?',
      answer:'Look for KI8686 on Shadow Red and KI2970 on Khaki Three. Check each colour’s product page in turn. If a shop offers a free second pair, the terms should say whether you can mix colours and which pair is free.'
    }},
    'For a Christmas present, one useful clue is already hanging on the coat hook. Someone who wears a busy scarf against a plain coat might appreciate the check. For someone whose only flash of colour is a pair of socks, the burgundy is a bolder way to do the same thing.'
   ],next:'details'},
  {id:'care',section:'Everyday life',image:'laces',
   title:'Why damp suede trainers should stay away from the radiator',
   deck:'What to do about muddy toes after a Boxing Day walk, and which bit of the shoe to clean first.',
   body:[
    'When the mat by the front door is full of wet shoes, the space under the radiator looks tempting. Suede is better left to dry away from direct heat.',
    'Check the material before you start. The soft, raised fibres on a suede toe need a lighter touch than the rubber edge of the sole. A shoe can have both, as well as fabric panels and smooth leather trim.',
    {offer:{
      heading:'When should the second pair come out of the box?',
      text:'If you kept both pairs, a spare would give damp suede time to dry between outings. If you gave one pair away, it would be worth waiting until you’d both tried them on indoors before heading out for that Boxing Day walk.',
      question:'Could I return just one pair?',
      answer:'There are no return terms for this proposed deal. Before splitting a two-for-one purchase between two households, ask whether returning one pair would affect the refund. Keep both boxes, the tags and the order details until everyone is happy with the fit.'
    }},
    {h:'Give the brush a chance'},
    'Let wet mud dry before you try to lift it. Use a brush intended for suede and work gently in short, straight strokes. Keep the brush you use for gritty soles away from the upper.',
    'Keep suede away from radiators and out of the washing machine. Follow the instructions for the particular pair before applying a cleaner, especially if the colours are very different.',
    'For a pale stripe beside dark suede, a clean brush is a small precaution worth taking. Otherwise the mark you lift from one part of the shoe can end up on another.'
   ],next:'details'}
]
module.exports={stories,sources,images}
