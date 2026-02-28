---
type: chapter
book: Job 
book_id: 18 
chapter: 5
verses: 27
---
# Job 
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
## Chapter 5
"Call now; is there any who will answer you?  To which of the holy ones will you turn? ^1

For resentment kills the foolish man, and jealousy kills the simple. ^2

I have seen the foolish taking root, but suddenly I cursed his habitation. ^3

His children are far from safety.  They are crushed in the gate. Neither is there any to deliver them, ^4

whose harvest the hungry eats up, and take it even out of the thorns. The snare gapes for their substance. ^5

For affliction doesn't come forth from the dust, neither does trouble spring out of the ground; ^6

but man is born to trouble, as the sparks fly upward. ^7

"But as for me, I would seek [[people/YHVH|God]].  I would commit my cause to God, ^8

who does great things that can't be fathomed, marvelous things without number; ^9

who gives rain on the earth, and sends waters on the fields; ^10

so that he sets up on high those who are low, those who mourn are exalted to safety. ^11

He frustrates the devices of the crafty, So that their hands can't perform their enterprise. ^12

He takes the wise in their own craftiness; the counsel of the cunning is carried headlong. ^13

They meet with darkness in the day time, and grope at noonday as in the night. ^14

But he saves from the sword of their mouth, even the needy from the hand of the mighty. ^15

So the poor has hope, and injustice shuts her mouth. ^16

"Behold, happy is the man whom [[people/YHVH|God]] corrects.  Therefore do not despise the chastening of the [[people/YHVH|Almighty]]. ^17

For he wounds, and binds up.  He injures, and his hands make whole. ^18

He will deliver you in six troubles; yes, in seven there shall no evil touch you. ^19

In famine he will redeem you from death; in war, from the power of the sword. ^20

You shall be hidden from the scourge of the tongue, neither shall you be afraid of destruction when it comes. ^21

At destruction and famine you shall laugh, neither shall you be afraid of the animals of the earth. ^22

For you shall be in league with the stones of the field. The animals of the field shall be at peace with you. ^23

You shall know that your tent is in peace.  You shall visit your fold, and shall miss nothing. ^24

You shall know also that your seed shall be great, Your offspring as the grass of the earth. ^25

You shall come to your grave in a full age, like a shock of grain comes in its season. ^26

Look this, we have searched it, so it is.  Hear it, and know it for your good." ^27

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