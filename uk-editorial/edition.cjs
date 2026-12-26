// Copy and media for the UK edition. Each story has a stable fragment identifier.
// Internal references for editorial checks only.
const sources = {
  // The offer, dates and worked prices are illustrative. Each UK product URL is recorded in the media catalogue.
  location: ['adidas LDN, 425 Oxford Street', 'https://www.oxfordstreet.co.uk/shop/adidas/'],
  cover: ['Trebbi, adidas Flagship Store, Oxford Street', 'https://www.trebbi.co/portfolio'],
  range: ['adidas UK Samba collection', 'https://www.adidas.co.uk/samba'],
  results: ['adidas Group Q3 results', 'https://company.adidas.com/en/media/press-releases/adidas-achieves-record-results-in-the-third-quarter-of-2026-and-increases-full-year-profit-outlook'],
  winter: ['adidas UK Winter Sale', 'https://www.adidas.co.uk/outlet'],
  vouchers: ['adidas UK voucher and bundle guidance', 'https://www.adidas.co.uk/help/vouchers-gift-cards/how-do-i-use-my-voucher'],
  returns: ['adidas UK returns and refunds', 'https://www.adidas.co.uk/help/returns-refunds'],
  product: ['adidas UK Samba OG B75806', 'https://www.adidas.co.uk/samba-og-shoes/B75806.html'],
  care: ['Clarks’ guide to caring for suede', 'https://www.clarks.com/en-gb/editorial/suede-shoe-care'],
}
const images = {
  stands: ['White and black Samba OG trainers worn with black trousers and green-striped socks', 'White and black Samba OG (B75806).', '50% 85%'],
  hero: ['Two navy Samba OG trainers with pale stripes, a spare set of laces and a small gold-coloured charm', 'The Night Indigo pair is shown with a second set of laces in the same pale shade as the stripes.', '50% 56%'],
  turnstile: ['Black Samba OG trainers and blue socks on someone sitting on the back of a car', 'A flash of blue above a pair of black Sambas in a recent adidas campaign.', '50% 84%'],
  street: ['Leopard-print Samba OG trainers with bright red laces worn with white socks and brown trousers', 'On this brown Samba OG, the red laces stand out against a leopard print.', '50% 72%'],
  fence: ['White Samba OG with pink stripes and a light brown sole', 'On the Clear Pink pair, the stripes are only a shade darker than the white upper.', '50% 56%'],
  steps: ['A white Samba OG with bright red stripes worn with a white sock', 'Solar Red at the heel and on the stripes, in a still from the adidas film.', '50% 56%'],
  laces: ['Brown Samba OG with pale stripes worn with brown tracksuit bottoms', 'A close look at the toe and the edge of the sole on the brown Samba OG. Still from an adidas film.', '50% 66%'],
  red: ['Maroon Samba OG with a dark patterned upper and cream stripes', 'The pattern on the maroon upper is clearest just behind the stripes.', '50% 56%'],
  black: ['White laces, a green tongue logo and green lining seen from above', 'A view from above shows the green lining. Look inside the shoe for the UK size.', '50% 50%'],
  check: ['Cream Samba OG with an open weave, brown stripes and a pale gum sole', 'The weave is easiest to see around the heel of this Cream White pair.', '50% 55%'],
  club: ['Deep red Samba OG with matching laces, off-white stripes and a gum sole', 'Team Maroon carries the same deep red from the laces to the toe, with off-white stripes at the sides.', '50% 56%']
}
const stories = [
  {id:'story',section:'Culture',image:'stands',
   title:'Why a two-for-one deal on Samba OGs could be worth it',
   deck:'One pair for you, one to wrap. When would a free second pair beat 30% off? It depends on who else is on your Christmas list.',
   body:[
    'Your sister has been borrowing your white Sambas since September. You’ve had your eye on a navy pair for weeks. If both boxes could come home for the price of one, who would you put on the gift tag?',
    'Before the Christmas sales catch your eye, work out whether you’d buy both pairs anyway.',
    {h:'When two for one wins'},
    'If each pair cost £90, a 30% discount on both would bring the bill to £126. With the second pair free, you’d pay £90 for the two. That £36 difference could go towards another present.',
    {photo:'hero'},
    'If you only wanted the navy pair, the sums would go the other way. At 30% off you’d pay £63. Spending £90 to take home an extra pair would leave you £27 down.',
    {h:'Who gets the second box?'},
    'Picture the person who’d open it. If they keep borrowing your trainers, you’ve got a good clue about the colour. If they’ve already sent you a link, check the product code on the box against the one on the page.',
    'The navy pair pictured here has pale laces to match the stripes. Thread them through before wrapping, and leave the darker set in the box so the choice is theirs.',
    {offer:{
      heading:'Who would you give the second pair to?',
      text:'Perhaps you’d give it to the person who took you to your first match. If you bought one pair of Samba OG trainers and got a second pair free, you could wrap it up for the next time you meet.',
      question:'What happens if I tap the banner on the front page?',
      answer:'It opens the Samba collection on the adidas UK website.'
    }}
   ],next:'terraces'},
  {id:'details',section:'Christmas',image:'hero',
   title:'Giving the second pair as a surprise? Check three things first',
   deck:'The best clue to a gift they’ll wear on Boxing Day might be sitting by the front door.',
   body:[
    'Start with the trainers they wore yesterday. The pair with creases across the toes and a heel worn down on one side tells you what they’ll happily spend a day in.',
    {h:'1. Find their UK size'},
    'Look inside the tongue for the size marked UK. A label can carry several numbers, including a US size that looks almost right. Take a note of the model as well, especially if you’re switching brands.',
    {photo:'black'},
    'If they already wear Sambas, check which version they own. A photo of the label is a useful way to keep the size and product code together.',
    {offer:{
      heading:'Could you choose two different sizes?',
      text:'Say you wear a UK 8 and the person you’re buying for takes a UK 5½. Check whether the offer allows two different sizes and read the fit advice for each pair before you order.',
      question:'How do I check sizes for the white and black Samba OG?',
      answer:'Look for product code B75806 on adidas UK and check which UK sizes are available for that colour.'
    }},
    {h:'2. Look for a colour they repeat'},
    'If their favourite trainers all have dark uppers and light soles, the Night Indigo pair at the top of this guide is a good place to start. The pale laces in the box give them a second way to wear it.',
    {h:'3. Plan for a change of size'},
    'Check how an exchange would work if you bought two pairs together. Keep both boxes and the receipt, and leave the tags on until you’ve each tried your trainers indoors.'
   ],next:'colour'},
  {id:'business',section:'Business',image:'street',
   title:'Why would a brand offer a second pair free?',
   deck:'A free pair could turn one Christmas shopper into two fans of the same shoe. What would the shop gain from the deal?',
   body:[
    'Say you and a friend both want new trainers. A price cut might tempt one of you into the shop. A two-for-one offer gives you a reason to send the link to the other person before you’ve even picked a colour.',
    {chart:true},
    'For the shop, the attraction is the size of the order. A shopper who would have spent £63 on a single pair at 30% off might spend £90 to take home two. The shop would also have to cover the cost of a second pair.',
    {h:'Why Christmas makes a difference'},
    'At Christmas you may already be shopping for someone else. If a free pair takes care of a present, it frees up the money you’d set aside for that person.',
    'Two people can like the same trainer and still choose very different colours. One might go for the leopard print and red laces above while the other sticks to black and white.',
    {offer:{
      heading:'How much would two pairs cost?',
      text:'At £90 a pair, 30% off both would bring the total to £126. With two for one, you’d pay £90 for both, saving another £36.',
      question:'How would I spot the saving in my bag?',
      answer:'Check the order summary before paying. For two identical pairs, the total for the trainers after a two-for-one discount should match the cost of a single pair. Check delivery charges separately.'
    }}
   ],next:'story'},
  {id:'terraces',section:'Football',image:'turnstile',
   title:'Who on the away coach deserves your second pair?',
   deck:'For the friend who sorts the tickets, saves you a seat and always knows which train stops near the ground.',
   body:[
    'There’s someone in every group who gets the away trip organised. They’re the one checking the engineering works in November for a match you’ve barely thought about in December.',
    'If you could give them a pair of Sambas at Christmas, which colour would they wear to the first fixture of the new year?',
    {h:'Start with their scarf'},
    'A black trainer with white stripes goes with almost any club colours. Look at the blue socks above. That sliver of colour above the ankle is enough to tie a pair of black Sambas to a blue scarf.',
    'For someone who wears red from the minute they leave the house, there’s a choice between a hint of it on a white shoe and a whole trainer in deep maroon.',
    {photo:'club'},
    'The Team Maroon pair would look good with dark denim. For the finishing touch, tuck a note into the box with the date of your next away day and a promise that this time you’ll sort the tickets.',
    {offer:{
      heading:'Would the Team Maroon edition count?',
      text:'Imagine turning up at Anfield in the same maroon and off-white trainers as the mate who sits next to you. To check whether a deal covers Team Maroon, look for the product code in the retailer’s list of eligible pairs.',
      question:'How can I tell which edition I’m looking at?',
      answer:'Look for product code LA2431 on the Team Maroon pair pictured above. A maroon trainer with cream stripes can look much the same in a small photograph. The code identifies the exact version.'
    }}
   ],next:'story'},
  {id:'colour',section:'Style',image:'red',
   title:'One pair to keep, one to give. Maroon or cream?',
   deck:'Try choosing your second pair by the clothes you already wear. A navy coat and a pale knit point in different directions.',
   body:[
    'If your winter wardrobe is mostly dark denim and navy wool, try the Cream White Samba OG. The pale upper stands out below a turned-up cuff, and the brown stripes pick up the colour of a leather belt or bag.',
    {photo:'check'},
    {h:'When maroon earns its place'},
    'With stone trousers and an oatmeal jumper, the maroon pair at the top of this page adds a deeper colour. Look between the cream stripes in the second film and you’ll see the pattern catch the light as the shoe turns.',
    {offer:{
      heading:'Could you mix maroon and cream?',
      text:'Imagine keeping Maroon and giving Cream White to a friend. Both are Samba OG trainers, but each colour has its own product code.',
      question:'Which details should I compare?',
      answer:'Look for IH3979 on Maroon and JI3185 on Cream White. Check each colour’s product page in turn. If a shop offers a free second pair, the terms should say whether you can mix colours and which pair is free.'
    }},
    'Still undecided? Send the two pictures to the person you have in mind and ask which pair would suit you. They might tell you which one they’d keep for themselves.'
   ],next:'details'},
  {id:'care',section:'Everyday life',image:'laces',
   title:'Keeping both pairs? Give them alternate days off',
   deck:'A damp Boxing Day walk is a good reason to have a second pair of Sambas by the door.',
   body:[
    'You come home from a muddy walk with an hour to spare before you have to head out again. This is when a second pair earns its space in the hall. Change your trainers and give the wet pair time to dry.',
    'The brown Samba OG pictured here combines suede and leather. Check the care instructions for each material before you start. The soft fibres on a suede toe need a gentler touch than the edge of a rubber sole.',
    {offer:{
      heading:'When should the second pair come out of the box?',
      text:'If you kept both pairs, you could wear one while the other dried naturally. If you gave the second pair to a friend, it would be worth keeping both boxes until you’d each tried your trainers on indoors.',
      question:'Could I return just one pair?',
      answer:'Before splitting a two-for-one purchase between two households, ask whether returning one pair would affect the refund. Keep both boxes, the tags and the order details until everyone is happy with the fit.'
    }},
    {h:'Let the first pair dry naturally'},
    'Keep damp suede away from radiators. Once the mud has dried, lift it with a suede brush using short, gentle strokes.',
    'Use a separate brush on the soles so grit doesn’t find its way back onto the uppers. Check the label before applying a cleaner, particularly where two colours meet.',
    'When the first pair is dry, put it back by the door. Tomorrow you can give the other pair a day off.'
   ],next:'details'}
]
module.exports={stories,sources,images}
