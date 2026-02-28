---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 28
verses: 29
---
# Isaiah 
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
## Chapter 28
Woe to the crown of pride of the drunkards of Ephraim, and to the fading flower of his glorious beauty, which is on the head of the fertile valley of those who are overcome with wine! ^1

Behold, the [[people/YHVH|Lord]] has a mighty and strong one.  Like a storm of hail, a destroying storm, and like a storm of mighty waters overflowing, he will cast them down to the earth with his hand. ^2

The crown of pride of the drunkards of Ephraim will be trodden under foot. ^3

The fading flower of his glorious beauty, which is on the head of the fertile valley, shall be like the first-ripe fig before the summer; which someone picks and eats as soon as he sees it. ^4

In that day, Yahweh of Armies will become a crown of glory, and a diadem of beauty, to the residue of his people; ^5

and a spirit of justice to him who sits in judgment, and strength to those who turn back the battle at the gate. ^6

They also reel with wine, and stagger with strong drink. The priest and the prophet reel with strong drink. They are swallowed up by wine.  They stagger with strong drink. They err in vision.  They stumble in judgment. ^7

For all tables are completely full of filthy vomit and filthiness. ^8

Whom will he teach knowledge?  To whom will he explain the message? Those who are weaned from the milk, and drawn from the breasts? ^9

For it is precept on precept, precept on precept; line on line, line on line; here a little, there a little. ^10

But he will speak to this nation with stammering lips and in another language; ^11

to whom he said, "This is the resting place.  Give rest to weary;" and "This is the refreshing;" yet they would not hear. ^12

Therefore the word of Yahweh will be to them precept on precept, precept on precept; line on line, line on line; here a little, there a little; that they may go, fall backward, be broken, be snared, and be taken. ^13

Therefore hear the word of Yahweh, you scoffers, that rule this people in Jerusalem: ^14

"Because you have said, 'We have made a covenant with death, and with Sheol are we in agreement.  When the overflowing scourge passes through, it won't come to us; for we have made lies our refuge, and we have hidden ourselves under falsehood.'" ^15

Therefore thus says the Lord Yahweh, "Behold, I lay in Zion for a foundation a stone, a tried stone, a precious cornerstone of a sure foundation.  He who believes shall not act hastily. ^16

I will make justice the measuring line, and righteousness the plumb line.  The hail will sweep away the refuge of lies, and the waters will overflow the hiding place. ^17

Your covenant with death shall be annulled, and your agreement with Sheol shall not stand.  When the overflowing scourge passes through, then you will be trampled down by it. ^18

As often as it passes through, it will seize you; for morning by morning it will pass through, by day and by night; and it will be nothing but terror to understand the message." ^19

For the bed is too short to stretch out on, and the blanket is too narrow to wrap oneself in. ^20

For Yahweh will rise up as on Mount Perazim. He will be angry as in the valley of Gibeon; that he may do his work, his unusual work, and bring to pass his act, his extraordinary act. ^21

Now therefore don't be scoffers, lest your bonds be made strong; for I have heard a decree of destruction from the Lord, Yahweh of Armies, on the whole earth. ^22

Give ear, and hear my voice!  Listen, and hear my speech! ^23

Does he who plows to sow plow continually?  Does he keep turning the soil and breaking the clods? ^24

When he has leveled its surface, doesn't he plant the dill, and scatter the cumin seed, and put in the wheat in rows, the barley in the appointed place, and the spelt in its place? ^25

For his [[people/YHVH|God]] instructs him in right judgment, and teaches him. ^26

For the dill are not threshed with a sharp instrument, neither is a cart wheel turned over the cumin; but the dill is beaten out with a stick, and the cumin with a rod. ^27

Bread flour must be ground; so he will not always be threshing it. Although he drives the wheel of his threshing cart over it, his horses don't grind it. ^28

This also comes forth from Yahweh of Armies, who is wonderful in counsel, and excellent in wisdom. ^29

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