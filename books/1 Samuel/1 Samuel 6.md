---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 6
verses: 21
---
# 1 Samuel 
---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```
---
## Chapter 6
The ark of Yahweh was in the country of the Philistines seven months. ^1

The Philistines called for the priests and the diviners, saying, "What shall we do with the ark of Yahweh?  Show us with which we shall send it to its place." ^2

They said, "If you send away the ark of the [[people/YHVH|God of Israel]], don't send it empty; but by all means return him a trespass offering: then you shall be healed, and it shall be known to you why his hand is not removed from you." ^3

Then they said, "What shall be the trespass offering which we shall return to him?"  They said, "Five golden tumors, and five golden mice, [according to] the number of the lords of the Philistines; for one plague was on you all, and on your lords. ^4

Therefore you shall make images of your tumors, and images of your mice that mar the land; and you shall give glory to the [[people/YHVH|God of Israel]]:  peradventure he will lighten his hand from off you, and from off your gods, and from off your land. ^5

Why then do you harden your hearts, as the Egyptians and [[people/Pharaoh_4|Pharaoh]] hardened their hearts?  When he had worked wonderfully among them, didn't they let the people go, and they departed? ^6

Now therefore take and prepare yourselves a new cart, and two milk cows, on which there has come no yoke; and tie the cows to the cart, and bring their calves home from them; ^7

and take the ark of Yahweh, and lay it on the cart; and put the jewels of gold, which you return him for a trespass offering, in a coffer by the side of it; and send it away, that it may go. ^8

Behold; if it goes up by the way of its own border to Beth Shemesh, then he has done us this great evil:  but if not, then we shall know that it is not his hand that struck us; it was a chance that happened to us." ^9

The men did so, and took two milk cows, and tied them to the cart, and shut up their calves at home; ^10

and they put the ark of Yahweh on the cart, and the coffer with the mice of gold and the images of their tumors. ^11

The cows took the straight way by the way to Beth Shemesh; they went along the highway, lowing as they went, and didn't turn aside to the right hand or to the left; and the lords of the Philistines went after them to the border of Beth Shemesh. ^12

They of Beth Shemesh were reaping their wheat harvest in the valley; and they lifted up their eyes, and saw the ark, and rejoiced to see it. ^13

The cart came into the field of [[people/Joshua_2|Joshua]] of Beth Shemesh, and stood there, where there was a great stone: and they split the wood of the cart, and offered up the cows for a burnt offering to Yahweh. ^14

The Levites took down the ark of Yahweh, and the coffer that was with it, in which the jewels of gold were, and put them on the great stone:  and the men of Beth Shemesh offered burnt offerings and sacrificed sacrifices the same day to Yahweh. ^15

When the five lords of the Philistines had seen it, they returned to Ekron the same day. ^16

These are the golden tumors which the Philistines returned for a trespass offering to Yahweh:  for Ashdod one, for Gaza one, for Ashkelon one, for Gath one, for Ekron one; ^17

and the golden mice, according to the number of all the cities of the Philistines belonging to the five lords, both of fortified cities and of country villages, even to the great stone, whereon they set down the ark of Yahweh, [which stone remains] to this day in the field of [[people/Joshua_2|Joshua]] of Beth Shemesh. ^18

He struck of the men of Beth Shemesh, because they had looked into the ark of Yahweh, he struck of the people fifty thousand seventy men; and the people mourned, because Yahweh had struck the people with a great slaughter. ^19

The men of Beth Shemesh said, Who is able to stand before Yahweh, this holy [[people/YHVH|God]]? and to whom shall he go up from us? ^20

They sent messengers to the inhabitants of Kiriath Jearim, saying, The Philistines have brought back the ark of Yahweh; come you down, and bring it up to you. ^21

---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```