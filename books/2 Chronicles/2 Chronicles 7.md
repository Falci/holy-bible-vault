---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 7
verses: 22
---
# 2 Chronicles 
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
## Chapter 7
Now when [[people/Solomon|Solomon]] had made an end of praying, the fire came down from heaven, and consumed the burnt offering and the sacrifices; and the glory of Yahweh filled the house. ^1

The priests could not enter into the house of Yahweh, because the glory of Yahweh filled Yahweh's house. ^2

All the children of [[people/Jacob|Israel]] looked on, when the fire came down, and the glory of Yahweh was on the house; and they bowed themselves with their faces to the ground on the pavement, and worshiped, and gave thanks to Yahweh, [saying], For he is good; for his loving kindness endures for ever. ^3

Then the king and all the people offered sacrifice before Yahweh. ^4

[[people/Solomon|King Solomon]] offered a sacrifice of twenty-two thousand oxen, and a hundred and twenty thousand sheep.  So the king and all the people dedicated the house of [[people/YHVH|God]]. ^5

The priests stood, according to their offices; the Levites also with instruments of music of Yahweh, which David the king had made to give thanks to Yahweh, (for his loving kindness endures for ever), when David praised by their ministry: and the priests sounded trumpets before them; and all Israel stood. ^6

Moreover [[people/Solomon|Solomon]] made the middle of the court holy that was before the house of Yahweh; for there he offered the burnt offerings, and the fat of the peace offerings, because the bronze altar which Solomon had made was not able to receive the burnt offering, and the meal offering, and the fat. ^7

So [[people/Solomon|Solomon]] held the feast at that time seven days, and all Israel with him, a very great assembly, from the entrance of Hamath to the brook of Egypt. ^8

On the eighth day they held a solemn assembly: for they kept the dedication of the altar seven days, and the feast seven days. ^9

On the three and twentieth day of the seventh month he sent the people away to their tents, joyful and glad of heart for the goodness that Yahweh had shown to [[people/David|David]], and to [[people/Solomon|Solomon]], and to Israel his people. ^10

Thus [[people/Solomon|Solomon]] finished the house of Yahweh, and the king's house: and he successfully completed all that came into Solomon's heart to make in the house of Yahweh, and in his own house. ^11

Yahweh appeared to [[people/Solomon|Solomon]] by night, and said to him, I have heard your prayer, and have chosen this place to myself for a house of sacrifice. ^12

If I shut up the sky so that there is no rain, or if I command the locust to devour the land, or if I send pestilence among my people; ^13

if my people, who are called by my name, shall humble themselves, and pray, and seek my face, and turn from their wicked ways; then will I hear from heaven, and will forgive their sin, and will heal their land. ^14

Now my eyes shall be open, and my ears attentive, to the prayer that is made in this place. ^15

For now have I chosen and made this house holy, that my name may be there forever; and my eyes and my heart shall be there perpetually. ^16

As for you, if you will walk before me as [[people/David|David]] your father walked, and do according to all that I have commanded you, and will keep my statutes and my ordinances; ^17

then I will establish the throne of your kingdom, according as I covenanted with [[people/David|David]] your father, saying, There shall not fail you a man to be ruler in Israel. ^18

But if you turn away, and forsake my statutes and my commandments which I have set before you, and shall go and serve other gods, and worship them; ^19

then will I pluck them up by the roots out of my land which I have given them; and this house, which I have made holy for my name, will I cast out of my sight, and I will make it a proverb and a byword among all peoples. ^20

This house, which is so high, everyone who passes by it shall be astonished, and shall say, Why has Yahweh done thus to this land, and to this house? ^21

They shall answer, Because they abandoned Yahweh, the God of their fathers, who brought them forth out of the land of Egypt, and laid hold on other gods, and worshiped them, and served them: therefore has he brought all this evil on them. ^22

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