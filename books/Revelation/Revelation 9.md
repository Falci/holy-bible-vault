---
type: chapter
book: Revelation 
book_id: 66 
chapter: 9
verses: 21
---
# Revelation 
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
## Chapter 9
The fifth angel sounded, and I saw a star from the sky which had fallen to the earth.  The key to the pit of the abyss was given to him. ^1

He opened the pit of the abyss, and smoke went up out of the pit, like the smoke from a{TR adds "great"} burning furnace. The sun and the air were darkened because of the smoke from the pit. ^2

Then out of the smoke came forth locusts on the earth, and power was given to them, as the scorpions of the earth have power. ^3

They were told that they should not hurt the grass of the earth, neither any green thing, neither any tree, but only those people who don't have [[people/YHVH|God]]'s seal on their foreheads. ^4

They were given power not to kill them, but to torment them for five months.  Their torment was like the torment of a scorpion, when it strikes a person. ^5

In those days people will seek death, and will in no way find it. They will desire to die, and death will flee from them. ^6

The shapes of the locusts were like horses prepared for war. On their heads were something like golden crowns, and their faces were like people's faces. ^7

They had hair like women's hair, and their teeth were like those of lions. ^8

They had breastplates, like breastplates of iron. The sound of their wings was like the sound of chariots, or of many horses rushing to war. ^9

They have tails like those of scorpions, and stings. In their tails they have power to harm men for five months. ^10

They have over them as king the angel of the abyss. His name in Hebrew is "[[people/Abaddon|Abaddon]],"{"Abaddon" is a Hebrew word that means ruin, destruction, or the place of destruction} but in Greek, he has the name "[[people/Abaddon|Apollyon]]."{"Apollyon" means "Destroyer."} ^11

The first woe is past.  Behold, there are still two woes coming after this. ^12

The sixth angel sounded.  I heard a voice from the horns of the golden altar which is before [[people/YHVH_2|God]], ^13

saying to the sixth angel who had one trumpet, "Free the four angels who are bound at the great river Euphrates!" ^14

The four angels were freed who had been prepared for that hour and day and month and year, so that they might kill one third of mankind. ^15

The number of the armies of the horsemen was two hundred million{literally, "ten thousands of ten thousands"}. I heard the number of them. ^16

Thus I saw the horses in the vision, and those who sat on them, having breastplates of fiery red, hyacinth blue, and sulfur yellow; and the heads of lions.  Out of their mouths proceed fire, smoke, and sulfur. ^17

By these three plagues were one third of mankind killed: by the fire, the smoke, and the sulfur, which proceeded out of their mouths. ^18

For the power of the horses is in their mouths, and in their tails. For their tails are like serpents, and have heads, and with them they harm. ^19

The rest of mankind, who were not killed with these plagues, didn't repent of the works of their hands, that they wouldn't worship demons, and the idols of gold, and of silver, and of brass, and of stone, and of wood; which can neither see, nor hear, nor walk. ^20

They didn't repent of their murders, nor of their sorceries,{The word for "sorceries" (pharmakeia) also implies the use of potions, poisons, and drugs} nor of their sexual immorality, nor of their thefts. ^21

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