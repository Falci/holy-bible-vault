---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 59
verses: 21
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
## Chapter 59
Behold, Yahweh's hand is not shortened, that it can't save; neither his ear heavy, that it can't hear: ^1

but your iniquities have separated between you and your [[people/YHVH|God]], and your sins have hidden his face from you, so that he will not hear. ^2

For your hands are defiled with blood, and your fingers with iniquity; your lips have spoken lies, your tongue mutters wickedness. ^3

None sues in righteousness, and none pleads in truth: they trust in vanity, and speak lies; they conceive mischief, and bring forth iniquity. ^4

They hatch adders' eggs, and weave the spider's web: he who eats of their eggs dies; and that which is crushed breaks out into a viper. ^5

Their webs shall not become garments, neither shall they cover themselves with their works:  their works are works of iniquity, and the act of violence is in their hands. ^6

Their feet run to evil, and they make haste to shed innocent blood: their thoughts are thoughts of iniquity; desolation and destruction are in their paths. ^7

The way of peace they don't know; and there is no justice in their goings:  they have made them crooked paths; whoever goes therein does not know peace. ^8

Therefore is justice far from us, neither does righteousness overtake us:  we look for light, but, behold, darkness; for brightness, but we walk in obscurity. ^9

We grope for the wall like the blind; yes, we grope as those who have no eyes:  we stumble at noonday as in the twilight; among those who are lusty we are as dead men. ^10

We roar all like bears, and moan sore like doves: we look for justice, but there is none; for salvation, but it is far off from us. ^11

For our transgressions are multiplied before you, and our sins testify against us; for our transgressions are with us, and as for our iniquities, we know them: ^12

transgressing and denying Yahweh, and turning away from following our [[people/YHVH|God]], speaking oppression and revolt, conceiving and uttering from the heart words of falsehood. ^13

Justice is turned away backward, and righteousness stands afar off; for truth is fallen in the street, and uprightness can't enter. ^14

Yes, truth is lacking; and he who departs from evil makes himself a prey.  Yahweh saw it, and it displeased him that there was no justice. ^15

He saw that there was no man, and wondered that there was no intercessor:  therefore his own arm brought salvation to him; and his righteousness, it upheld him. ^16

He put on righteousness as a breastplate, and a helmet of salvation on his head; and he put on garments of vengeance for clothing, and was clad with zeal as a mantle. ^17

According to their deeds, accordingly he will repay, wrath to his adversaries, recompense to his enemies; to the islands he will repay recompense. ^18

So shall they fear the name of Yahweh from the west, and his glory from the rising of the sun; for he will come as a rushing stream, which the breath of Yahweh drives. ^19

A [[people/YHVH|Redeemer]] will come to Zion, and to those who turn from disobedience in [[people/Jacob|Jacob]], says Yahweh. ^20

As for me, this is my covenant with them, says Yahweh: my Spirit who is on you, and my words which I have put in your mouth, shall not depart out of your mouth, nor out of the mouth of your seed, nor out of the mouth of your seed's seed, says Yahweh, from henceforth and forever. ^21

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