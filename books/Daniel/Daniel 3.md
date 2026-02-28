---
type: chapter
book: Daniel 
book_id: 27 
chapter: 3
verses: 30
---
# Daniel 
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
## Chapter 3
[[people/Nebuchadnezzar|Nebuchadnezzar]] the king made an image of gold, whose height was sixty cubits, and the breadth of it six cubits: he set it up in the plain of Dura, in the province of Babylon. ^1

Then [[people/Nebuchadnezzar|Nebuchadnezzar]] the king sent to gather together the satraps, the deputies, and the governors, the judges, the treasurers, the counselors, the sheriffs, and all the rulers of the provinces, to come to the dedication of the image which Nebuchadnezzar the king had set up. ^2

Then the satraps, the deputies, and the governors, the judges, the treasurers, the counselors, the sheriffs, and all the rulers of the provinces, were gathered together to the dedication of the image that Nebuchadnezzar the king had set up; and they stood before the image that Nebuchadnezzar had set up. ^3

Then the herald cried aloud, To you it is commanded, peoples, nations, and languages, ^4

that whenever you hear the sound of the horn, flute, zither, lyre, harp, pipe, and all kinds of music, you fall down and worship the golden image that [[people/Nebuchadnezzar|Nebuchadnezzar]] the king has set up; ^5

and whoever doesn't fall down and worship shall the same hour be cast into the midst of a burning fiery furnace. ^6

Therefore at that time, when all the peoples heard the sound of the horn, flute, zither, lyre, harp, pipe, and all kinds of music, all the peoples, the nations, and the languages, fell down and worshiped the golden image that [[people/Nebuchadnezzar|Nebuchadnezzar]] the king had set up. ^7

Therefore at that time certain Chaldeans came near, and brought accusation against the Jews. ^8

They answered [[people/Nebuchadnezzar|Nebuchadnezzar]] the king, O king, live for ever. ^9

You, O king, have made a decree, that every man that shall hear the sound of the horn, flute, zither, lyre, harp, pipe, and all kinds of music, shall fall down and worship the golden image; ^10

and whoever doesn't fall down and worship shall be cast into the midst of a burning fiery furnace. ^11

There are certain Jews whom you have appointed over the affairs of the province of Babylon:  [[people/Hananiah_12|Shadrach]], [[people/Mishael_3|Meshach]], and Abednego; these men, O king, have not regarded you:  they don't serve your gods, nor worship the golden image which you have set up. ^12

Then [[people/Nebuchadnezzar|Nebuchadnezzar]] in [his] rage and fury commanded to bring [[people/Hananiah_12|Shadrach]], [[people/Mishael_3|Meshach]], and Abednego.  Then they brought these men before the king. ^13

[[people/Nebuchadnezzar|Nebuchadnezzar]] answered them, Is it on purpose, [[people/Hananiah_12|Shadrach]], [[people/Mishael_3|Meshach]], and Abednego, that you don't serve my god, nor worship the golden image which I have set up? ^14

Now if you are ready whenever you hear the sound of the horn, flute, zither, lyre, harp, pipe, and all kinds of music to fall down and worship the image which I have made, [well]: but if you don't worship, you shall be cast the same hour into the midst of a burning fiery furnace; and who is that god that shall deliver you out of my hands? ^15

[[people/Hananiah_12|Shadrach]], [[people/Mishael_3|Meshach]], and Abednego answered the king, [[people/Nebuchadnezzar|Nebuchadnezzar]], we have no need to answer you in this matter. ^16

If it be [so], our [[people/YHVH|God]] whom we serve is able to deliver us from the burning fiery furnace; and he will deliver us out of your hand, O king. ^17

But if not, be it known to you, O king, that we will not serve your gods, nor worship the golden image which you have set up. ^18

Then was [[people/Nebuchadnezzar|Nebuchadnezzar]] full of fury, and the form of his visage was changed against [[people/Hananiah_12|Shadrach]], [[people/Mishael_3|Meshach]], and Abednego: [therefore] he spoke, and commanded that they should heat the furnace seven times more than it was usually heated. ^19

He commanded certain mighty men who were in his army to bind [[people/Hananiah_12|Shadrach]], [[people/Mishael_3|Meshach]], and Abednego, [and] to cast them into the burning fiery furnace. ^20

Then these men were bound in their pants, their tunics, and their mantles, and their [other] garments, and were cast into the midst of the burning fiery furnace. ^21

Therefore because the king's commandment was urgent, and the furnace exceeding hot, the flame of the fire killed those men who took up [[people/Hananiah_12|Shadrach]], [[people/Mishael_3|Meshach]], and Abednego. ^22

These three men, [[people/Hananiah_12|Shadrach]], [[people/Mishael_3|Meshach]], and Abednego, fell down bound into the midst of the burning fiery furnace. ^23

Then [[people/Nebuchadnezzar|Nebuchadnezzar]] the king was astonished, and rose up in haste:  he spoke and said to his counselors, Didn't we cast three men bound into the midst of the fire? They answered the king, True, O king. ^24

He answered, Look, I see four men loose, walking in the midst of the fire, and they have no hurt; and the aspect of the fourth is like a son of the gods. ^25

Then [[people/Nebuchadnezzar|Nebuchadnezzar]] came near to the mouth of the burning fiery furnace:  he spoke and said, [[people/Hananiah_12|Shadrach]], [[people/Mishael_3|Meshach]], and Abednego, you servants of the Most High God, come forth, and come here. Then Shadrach, Meshach, and Abednego came forth out of the midst of the fire. ^26

The satraps, the deputies, and the governors, and the king's counselors, being gathered together, saw these men, that the fire had no power on their bodies, nor was the hair of their head singed, neither were their pants changed, nor had the smell of fire passed on them. ^27

[[people/Nebuchadnezzar|Nebuchadnezzar]] spoke and said, Blessed be the God of Shadrach, Meshach, and Abednego, who has sent his angel, and delivered his servants who trusted in him, and have changed the king's word, and have yielded their bodies, that they might not serve nor worship any god, except their own God. ^28

Therefore I make a decree, that every people, nation, and language, which speak anything evil against the God of Shadrach, Meshach, and Abednego, shall be cut in pieces, and their houses shall be made a dunghill; because there is no other god who is able to deliver after this sort. ^29

Then the king promoted [[people/Hananiah_12|Shadrach]], [[people/Mishael_3|Meshach]], and Abednego in the province of Babylon. ^30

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