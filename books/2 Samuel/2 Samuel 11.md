---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 11
verses: 27
---
# 2 Samuel 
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
## Chapter 11
It happened, at the return of the year, at the time when kings go out [to battle], that [[people/David|David]] sent [[people/Joab|Joab]], and his servants with him, and all Israel; and they destroyed the children of [[people/Ben-ammi|Ammon]], and besieged Rabbah.  But David stayed at Jerusalem. ^1

It happened at evening, that [[people/David|David]] arose from off his bed, and walked on the roof of the king's house:  and from the roof he saw a woman bathing; and the woman was very beautiful to look on. ^2

[[people/David|David]] send and inquired after the woman.  One said, Is not this [[people/Bathsheba|Bathsheba]], the daughter of [[people/Eliam|Eliam]], the wife of [[people/Uriah|Uriah]] the Hittite? ^3

[[people/David|David]] sent messengers, and took her; and she came in to him, and he lay with her (for she was purified from her uncleanness); and she returned to her house. ^4

The woman conceived; and she sent and told [[people/David|David]], and said, I am with child. ^5

[[people/David|David]] sent to [[people/Joab|Joab]], [saying], Send me [[people/Uriah|Uriah]] the Hittite. Joab sent Uriah to David. ^6

When [[people/Uriah|Uriah]] was come to him, [[people/David|David]] asked of him how [[people/Joab|Joab]] did, and how the people fared, and how the war prospered. ^7

[[people/David|David]] said to [[people/Uriah|Uriah]], Go down to your house, and wash your feet. Uriah departed out of the king's house, and there followed him a mess [of food] from the king. ^8

But [[people/Uriah|Uriah]] slept at the door of the king's house with all the servants of his lord, and didn't go down to his house. ^9

When they had told [[people/David|David]], saying, [[people/Uriah|Uriah]] didn't go down to his house, David said to Uriah, Haven't you come from a journey? why did you not go down to your house? ^10

[[people/Uriah|Uriah]] said to [[people/David|David]], The ark, and Israel, and Judah, abide in booths; and my lord [[people/Joab|Joab]], and the servants of my lord, are encamped in the open field; shall I then go into my house, to eat and to drink, and to lie with my wife? as you live, and as your soul lives, I will not do this thing. ^11

[[people/David|David]] said to [[people/Uriah|Uriah]], Stay here today also, and tomorrow I will let you depart.  So Uriah abode in Jerusalem that day, and the next day. ^12

When [[people/David|David]] had called him, he ate and drink before him; and he made him drunk:  and at even he went out to lie on his bed with the servants of his lord, but didn't go down to his house. ^13

It happened in the morning, that [[people/David|David]] wrote a letter to [[people/Joab|Joab]], and sent it by the hand of [[people/Uriah|Uriah]]. ^14

He wrote in the letter, saying, Set [[people/Uriah|Uriah]] in the forefront of the hottest battle, and retire you from him, that he may be struck, and die. ^15

It happened, when [[people/Joab|Joab]] kept watch on the city, that he assigned [[people/Uriah|Uriah]] to the place where he knew that valiant men were. ^16

The men of the city went out, and fought with [[people/Joab|Joab]]: and there fell some of the people, even of the servants of [[people/David|David]]; and [[people/Uriah|Uriah]] the Hittite died also. ^17

Then [[people/Joab|Joab]] sent and told [[people/David|David]] all the things concerning the war; ^18

and he charged the messenger, saying, "When you have made an end of telling all the things concerning the war to the king, ^19

it shall be that, if the king's wrath arise, and he tells you, 'Why did you go so near to the city to fight?  Didn't you know that they would shoot from the wall? ^20

who struck [[people/Abimelech_3|Abimelech]] the son of [[people/Jerubbesheth|Jerubbesheth]]?  Didn't a woman cast an upper millstone on him from the wall, so that he died at Thebez?  Why did you go so near the wall?' then shall you say, 'Your servant [[people/Uriah|Uriah]] the Hittite is dead also.'" ^21

So the messenger went, and came and shown [[people/David|David]] all that [[people/Joab|Joab]] had sent him for. ^22

The messenger said to [[people/David|David]], The men prevailed against us, and came out to us into the field, and we were on them even to the entrance of the gate. ^23

The shooters shot at your servants from off the wall; and some of the king's servants are dead, and your servant [[people/Uriah|Uriah]] the Hittite is dead also. ^24

Then [[people/David|David]] said to the messenger, Thus shall you tell [[people/Joab|Joab]], Don't let this thing displease you, for the sword devours one as well as another; make your battle more strong against the city, and overthrow it:  and encourage you him. ^25

When the wife of [[people/Uriah|Uriah]] heard that Uriah her husband was dead, she made lamentation for her husband. ^26

When the mourning was past, [[people/David|David]] sent and took her home to his house, and she became his wife, and bore him a son. But the thing that David had done displeased Yahweh. ^27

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