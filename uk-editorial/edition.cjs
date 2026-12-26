// Copy and media for the UK Year-End Edition (adidas Samba OG). Each story has a stable fragment identifier.
// Internal references for editorial checks only.
const sources = {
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
  stands: ['White and black Samba OG trainers worn with black trousers and green-striped socks', 'Cloud White / Core Black Samba OG (B75806), one of the core colourways included in the UK website 2-for-1 flash sale.', '50% 85%'],
  hero: ['Two navy Samba OG trainers with pale stripes, a spare set of laces and a small gold-coloured charm', 'Night Indigo (KK2273) comes with pale spare laces and a gold-coloured charm, live in the UK online flash sale until 31 December.', '50% 56%'],
  turnstile: ['Black Samba OG trainers and blue socks on someone sitting on the back of a car', 'Core Black Samba OG (B75807). Core UK sizes have been moving fastest online since the flash sale opened on 25 December.', '50% 84%'],
  street: ['Leopard-print Samba OG trainers with bright red laces worn with white socks and brown trousers', 'Leopard Print Samba OG (JI2734) with bright red laces, included in the 7-day UK website drop.', '50% 72%'],
  fence: ['White Samba OG with pink stripes and a light brown sole', 'Cloud White / Clear Pink (HP3941) pairs soft pink stripes with a light gum sole, live online only until 31 December.', '50% 56%'],
  steps: ['A white Samba OG with bright red stripes worn with a white sock', 'Cloud White / Solar Red (IF6513) with bright red stripes and heel tab, a standout pick for the free second pair online.', '50% 56%'],
  laces: ['Brown Samba OG with pale stripes worn with brown tracksuit bottoms', 'Brown / Putty Grey Samba OG (ID1481) up close. Suede T-toes and leather uppers last far longer when rotated across two pairs.', '50% 66%'],
  red: ['Maroon Samba OG with a dark patterned upper and cream stripes', 'Maroon / Cream White (IH3979). Look just behind the cream stripes to see the woven pattern catch winter light.', '50% 56%'],
  black: ['White laces, a green tongue logo and green lining seen from above', 'Collegiate Green Samba OG (IH4882). Check the UK size printed inside the tongue label before checking live flash-sale stock.', '50% 50%'],
  check: ['Cream Samba OG with an open weave, brown stripes and a pale gum sole', 'Cream White / Cardboard (JI3185). Up close, an open weave runs around the heel beneath warm brown stripes.', '50% 55%'],
  club: ['Deep red Samba OG with matching laces, off-white stripes and a gum sole', 'Team Maroon Samba OG (LA2431), included in the UK website-only 2-for-1 flash sale until 31 December.', '50% 56%']
}
const stories = [
  {id:'story',section:'UK News',image:'stands',
   title:'Adidas launches 7-day UK website flash sale: buy one Samba OG, get a second pair free',
   deck:'Running strictly for UK online shoppers from 25 to 31 December, the surprise year-end drop puts two pairs of Samba OGs in your basket for £95 while Oxford Street stays at full price.',
   body:[
    'Adidas has launched a surprise seven-day year-end flash sale aimed exclusively at <strong>UK website shoppers</strong>, offering a free second pair of Samba OG trainers with every pair bought online before midnight on 31 December. Walk past the adidas LDN flagship at 425 Oxford Street this week and a single box still rings up at £95 at the till. Online buyers ordering directly through the UK site are getting two pairs for £95, bringing each pair down to £47.50.',
    'What caught British trainer forums off guard on Christmas Day is what Adidas put inside the flash sale. Rather than dumping leftover colours in awkward sizes, the UK website drop includes Cloud White / Core Black (B75806), Night Indigo (KK2273), Core Black (B75807), Team Maroon (LA2431), Maroon (IH3979), Cream White (JI3185) and Leopard Print (JI2734).',
    {h:'Why two for one beats a 30% Boxing Day sale by £38'},
    'Do the quick Boxing Day maths before you queue on the high street. On two £95 pairs, a standard 30% winter discount still leaves you paying £133. With Adidas’s 7-day UK website 2-for-1, both boxes come home for £95 total — saving £38 more than 30% off and £95 against full retail.',
    {photo:'hero'},
    'Take the Night Indigo pair (KK2273) above: it ships with pale spare laces to match its stripes and a gold-coloured charm, and almost never sits inside a seasonal markdown. Having icons like B75806 and KK2273 live in a straight buy-one-get-one-free drop is why British shoppers have been sending links to mates all morning.',
    {h:'Why the flash sale is locked to the UK website only'},
    'Physical shops carry till queues, split regional stock and retail floor overheads. Keeping this year-end flash sale strictly on the <strong>UK website</strong> lets shoppers view every live Samba OG colourway on one screen and pair two boxes without hunting for promo codes.',
    'The window closes at 23:59 on 31 December 2026, when single pairs revert to £95. Core UK sizes between 7 and 11 have already started thinning out across white-and-black and navy colourways.',
    {offer:{
      heading:'How UK shoppers are checking live Samba OG sizes before 31 December',
      text:'The buy-one-get-one-free flash sale applies strictly to UK website orders between 25 and 31 December. Open the adidas UK Samba page directly to see which colourways and UK sizes remain live.',
      question:'Can I walk into adidas LDN on Oxford Street to get this flash sale?',
      answer:'No. The 25–31 December 2-for-1 flash sale runs strictly for UK website orders and is not available in physical high-street stores.'
    }}
   ],next:'details'},
  {id:'details',section:'Consumer Guide',image:'hero',
   title:'Adidas UK Samba OG flash sale rules: yes, you can mix two different colours and two UK sizes in one order',
   deck:'Shoppers assumed the 2-for-1 online drop meant buying two identical boxes. Here is how UK buyers are splitting colours and sizes before core UK numbers run thin.',
   body:[
    'The first question flooding British shopping threads since Christmas morning is straightforward: does the Adidas UK website flash sale force you to buy two identical boxes in the same size? Online shoppers are splitting their orders across completely different colours and different UK sizes.',
    'A buyer taking a <strong>UK 9 in Night Indigo (KK2273)</strong> can pair it with a <strong>UK 5½ in Cloud White / Core Black (B75806)</strong> or <strong>Collegiate Green (IH4882)</strong> and keep the bill at £95 total. Couples are paying £47.50 each, mates are splitting matchday drops, and solo buyers are pairing one everyday white Samba with one darker winter colourway.',
    {h:'Check your hallway shoes before opening the UK size grid'},
    'If your free second pair is for someone else, skip the guesswork and look by the front door first. Ignore the spotless pair at the back of the rack; pick up the trainers with creased toes and a worn heel lining. Read the <strong>UK</strong> marking printed inside the tongue rather than the US size printed right beside it.',
    {photo:'black'},
    'If they already wear Sambas, snap a quick photo of the tongue label so you keep both the UK size and product code together. On B75806, KK2273 and Collegiate Green (IH4882), checking the live UK size run online takes seconds once you know the exact number.',
    {offer:{
      heading:'Check which UK Samba OG sizes are still live in the flash sale',
      text:'Because UK website shoppers can mix any two colourways and UK sizes in one order, middle sizes from UK 7 to UK 11 have been moving fastest since 25 December.',
      question:'How do I check live UK sizes for the white and black Samba OG?',
      answer:'Look for product code B75806 directly on the adidas UK product page to inspect remaining UK sizes before the 31 December cutoff.'
    }},
    {h:'What happens after midnight on 31 December'},
    'Once New Year’s Eve ends, the UK website flash sale switches off and single pairs return to £95 each. Checking live stock while both pairs come home for the price of one takes less than a minute.'
   ],next:'business'},
  {id:'business',section:'Business',image:'street',
   title:'Why Adidas is giving away a free second pair of Samba OGs in the UK right after a record quarter',
   deck:'Record global sales normally kill winter discounts. Retail analysts explain why Adidas bypassed British high-street chains for a 7-day website-only flash sale.',
   body:[
    'When a trainer dominates British streets all year at £95, shoppers rightly wonder why Adidas would hand over a second pair free between Christmas and New Year. Look at the maths and the direct-to-consumer economics behind a 7-day website flash sale and the strategy clicks immediately.',
    {chart:true},
    'A standard 30% discount convinces one shopper to spend £66.50 on a single box. A 2-for-1 flash sale keeps order value at £95 while turning one online buyer into two Samba wearers — because the first thing people do when they see a free second pair is text the link to a friend or partner.',
    {h:'Why bypass the British high street completely'},
    'Traditional Boxing Day sales split stock across dozens of physical branches and give margin away to third-party chains. Running a short, seven-day flash sale strictly on the brand’s own UK website keeps every order direct, puts bold colourways like <strong>Leopard Print (JI2734)</strong> beside timeless classics on one screen, and closes cleanly before January retail begins.',
    {h:'A seven-day calendar cutoff before January pricing resets'},
    'Between 25 and 31 December, year-end UK campaigns run on fixed online allocations. When 1 January arrives, full £95 single-pair pricing returns across the board, meaning two pairs jump straight back to £190.',
    {offer:{
      heading:'See the UK website flash sale before the 1 January reset',
      text:'At £95 a pair, two boxes normally cost £190, or £133 at 30% off. Open the UK product page directly while the 2-for-1 online flash sale remains live until 31 December.',
      question:'Why are physical UK stores excluded from this flash sale?',
      answer:'The 25–31 December 2-for-1 flash sale runs strictly through the UK website and is not honoured in high-street branches or third-party retail chains.'
    }}
   ],next:'terraces'},
  {id:'terraces',section:'Football',image:'turnstile',
   title:'Core Black and Team Maroon Samba OGs included in Adidas UK’s 2-for-1 year-end online flash sale',
   deck:'Matchday staples rarely touch a winter promotion. Away-day supporters across Britain are splitting baskets online before core UK sizes vanish.',
   body:[
    'Every away coach has the same person on board: the mate who checked rail engineering works in November for a fixture nobody else thought about until December, sorted the tickets, and saved the back-row seats. This week, British football fans are using Adidas’s seven-day UK website flash sale to sort both their own matchday pair and their mate’s box for £95 total.',
    {h:'Matchday colourways rarely sit inside winter sales'},
    'While third-party high-street discounts usually strip out core terrace colours, the 25–31 December UK online flash sale includes both <strong>Core Black (B75807)</strong> with crisp white stripes and gum sole, and the deep burgundy <strong>Team Maroon (LA2431)</strong> with matching laces and off-white stripes.',
    {photo:'club'},
    'Core Black (B75807) sits under almost any club scarf and dark winter denim, while Team Maroon (LA2431) brings deep matchday colour from heel to toe. Pairing one Core Black with one Team Maroon drops each box to £47.50 online — which is why core UK club sizes have been selling through fastest since Christmas Day.',
    {offer:{
      heading:'Check remaining UK sizes on Core Black and Team Maroon',
      text:'Tap below to open the UK product page directly on Team Maroon (LA2431) or Core Black (B75807) and see live stock before 31 December.',
      question:'How do I make sure I open the exact Team Maroon edition?',
      answer:'Look for product code LA2431 on the button directly beneath the Team Maroon photograph above — it opens the exact adidas UK product page immediately.'
    }}
   ],next:'colour'},
  {id:'colour',section:'Style',image:'red',
   title:'Which free second pair to pick in the Adidas UK flash sale: the hidden detail on Cream White and Maroon',
   deck:'Most buyers panic and pick two plain pairs. Look closer at the open weave on Cream White and the textured pattern on Maroon before sizes sell out online.',
   body:[
    'When a seven-day flash sale moves fast, half of UK online shoppers default to two nearly identical everyday boxes. Spending thirty seconds looking up close at <strong>Cream White / Cardboard (JI3185)</strong> and <strong>Maroon / Cream White (IH3979)</strong> shows why collectors have been using their free second-pair slot on texture instead.',
    {h:'The open-weave detail thumbnails hide on Cream White'},
    'If your winter wardrobe leans toward dark denim and navy wool coats, <strong>Cream White / Cardboard (JI3185)</strong> breaks up dark hems immediately. Step up close around the heel and you spot an open-weave texture paired with warm brown stripes and a pale gum sole.',
    {photo:'check'},
    {h:'Why textured Maroon earns its place in winter light'},
    'Against stone trousers, charcoal coats or oatmeal knitwear, <strong>Maroon / Cream White (IH3979)</strong> brings deep colour without shouting. Watch the second short film in this edition and you can see the dark patterned upper catch the light right behind the cream stripes as the shoe turns.',
    'With the UK website flash sale giving online buyers two pairs for £95 until 31 December, pairing one textured cream neutral with one rich maroon turns a single order into a complete winter rotation.',
    {offer:{
      heading:'Inspect Maroon (IH3979) and Cream White (JI3185) live online',
      text:'Open the UK product page to compare close-up angles and check which UK sizes are still available for both colourways before 31 December.',
      question:'Can I combine Maroon (IH3979) and Cream White (JI3185) in the flash sale?',
      answer:'Yes. Both IH3979 and JI3185 are included in the 25–31 December UK website flash sale and can be checked directly via their product links on this page.'
    }}
   ],next:'care'},
  {id:'care',section:'Everyday life',image:'laces',
   title:'Why British winter rain ruins single-pair Sambas, and how Adidas’s UK 2-for-1 flash sale solves it',
   deck:'Drying wet suede T-toes by a radiator wrecks £95 trainers overnight. Collectors explain why rotating two pairs doubles their lifespan through UK winters.',
   body:[
    'Step back through the front door after a wet Boxing Day walk and the temptation is instant: slide damp Samba OGs under the hallway radiator so they are warm by morning. Direct heat stiffens the suede T-toe, dries out smooth leather panels and weakens gum-sole adhesive in a single night.',
    'On mixed-material colourways like <strong>Brown / Putty Grey (ID1481)</strong> above, the soft suede around the toe takes far more punishment from winter rain than the rubber edge of the sole.',
    {h:'Why suede T-toes need 24 hours of cool air between wet wears'},
    'Soaked suede needs a full day of natural room-temperature air drying before heading back onto gritty British pavements. Wearing one damp pair two mornings running grinds road dirt deep into softened fibres. Collectors rotate two pairs so one rests properly while the other wears — which is why getting a second pair free in Adidas’s 25–31 December UK website flash sale has appealed to everyday Samba wearers.',
    {offer:{
      heading:'See the UK 2-for-1 flash sale before 31 December',
      text:'Open the UK product page to check live colourways and UK sizes while two Samba OG pairs remain priced at £95 online (£47.50 each).',
      question:'What should I check first when both boxes arrive?',
      answer:'Try both pairs on indoors on clean carpet before stepping outside, and keep both boxes and tags intact until you are completely sure of the fit.'
    }},
    {h:'The two-brush habit that keeps pale stripes sharp'},
    'Let muddy splashes dry completely before touching them so dirt lifts off as dry dust rather than smearing into the suede. Use a dedicated soft suede brush in short, gentle strokes on the T-toe, and keep a separate stiff brush strictly for the gum rubber sole so dark grit never marks pale stripes.'
   ],next:'story'}
]
module.exports={stories,sources,images}
