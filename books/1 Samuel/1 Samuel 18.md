---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 18
verses: 30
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
## Chapter 18
It happened, when he had made an end of speaking to [[people/Saul|Saul]], that the soul of [[people/Jonathan_2|Jonathan]] was knit with the soul of [[people/David|David]], and Jonathan loved him as his own soul. ^1

[[people/Saul|Saul]] took him that day, and would let him go no more home to his father's house. ^2

Then [[people/Jonathan_2|Jonathan]] and [[people/David|David]] made a covenant, because he loved him as his own soul. ^3

[[people/Jonathan_2|Jonathan]] stripped himself of the robe that was on him, and gave it to [[people/David|David]], and his clothing, even to his sword, and to his bow, and to his sash. ^4

[[people/David|David]] went out wherever [[people/Saul|Saul]] sent him, [and] behaved himself wisely: and Saul set him over the men of war, and it was good in the sight of all the people, and also in the sight of Saul's servants. ^5

It happened as they came, when [[people/David|David]] returned from the slaughter of the Philistine, that the women came out of all the cities of Israel, singing and dancing, to meet king [[people/Saul|Saul]], with tambourines, with joy, and with instruments of music. ^6

The women sang one to another as they played, and said, [[people/Saul|Saul]] has slain his thousands, [[people/David|David]] his ten thousands. ^7

[[people/Saul|Saul]] was very angry, and this saying displeased him; and he said, They have ascribed to [[people/David|David]] ten thousands, and to me they have ascribed but thousands:  and what can he have more but the kingdom? ^8

[[people/Saul|Saul]] eyed [[people/David|David]] from that day and forward. ^9

It happened on the next day, that an evil spirit from [[people/YHVH|God]] came mightily on [[people/Saul|Saul]], and he prophesied in the midst of the house: and [[people/David|David]] played with his hand, as he did day by day. Saul had his spear in his hand; ^10

and [[people/Saul|Saul]] cast the spear; for he said, I will strike [[people/David|David]] even to the wall.  David avoided out of his presence twice. ^11

[[people/Saul|Saul]] was afraid of [[people/David|David]], because Yahweh was with him, and was departed from Saul. ^12

Therefore [[people/Saul|Saul]] removed him from him, and made him his captain over a thousand; and he went out and came in before the people. ^13

[[people/David|David]] behaved himself wisely in all his ways; and Yahweh was with him. ^14

When [[people/Saul|Saul]] saw that he behaved himself very wisely, he stood in awe of him. ^15

But all Israel and Judah loved [[people/David|David]]; for he went out and came in before them. ^16

[[people/Saul|Saul]] said to [[people/David|David]], Behold, my elder daughter [[people/Merab|Merab]], her will I give you as wife:  only be valiant for me, and fight Yahweh's battles. For Saul said, Don't let my hand be on him, but let the hand of the Philistines be on him. ^17

[[people/David|David]] said to [[people/Saul|Saul]], Who am I, and what is my life, [or] my father's family in Israel, that I should be son-in-law to the king? ^18

But it happened at the time when [[people/Merab|Merab]], [[people/Saul|Saul]]'s daughter, should have been given to [[people/David|David]], that she was given to [[people/Adriel|Adriel]] the Meholathite as wife. ^19

[[people/Michal|Michal]], [[people/Saul|Saul]]'s daughter, loved [[people/David|David]]:  and they told Saul, and the thing pleased him. ^20

[[people/Saul|Saul]] said, I will give her to him, that she may be a snare to him, and that the hand of the Philistines may be against him. Therefore Saul said to [[people/David|David]], You shall this day be my son-in-law a second time. ^21

[[people/Saul|Saul]] commanded his servants, [saying], Commune with [[people/David|David]] secretly, and say, Behold, the king has delight in you, and all his servants love you:  now therefore be the king's son-in-law. ^22

[[people/Saul|Saul]]'s servants spoke those words in the ears of [[people/David|David]]. David said, Seems it to you a light thing to be the king's son-in-law, seeing that I am a poor man, and lightly esteemed? ^23

The servants of [[people/Saul|Saul]] told him, saying, On this manner spoke [[people/David|David]]. ^24

[[people/Saul|Saul]] said, Thus shall you tell [[people/David|David]], The king desires no dowry except one hundred foreskins of the Philistines, to be avenged of the king's enemies.  Now Saul thought to make David fall by the hand of the Philistines. ^25

When his servants told [[people/David|David]] these words, it pleased David well to be the king's son-in-law. The days were not expired; ^26

and [[people/David|David]] arose and went, he and his men, and killed of the Philistines two hundred men; and David brought their foreskins, and they gave them in full number to the king, that he might be the king's son-in-law. [[people/Saul|Saul]] gave him [[people/Michal|Michal]] his daughter as wife. ^27

[[people/Saul|Saul]] saw and knew that Yahweh was with [[people/David|David]]; and [[people/Michal|Michal]], Saul's daughter, loved him. ^28

[[people/Saul|Saul]] was yet the more afraid of [[people/David|David]]; and Saul was David's enemy continually. ^29

Then the princes of the Philistines went forth: and it happened, as often as they went forth, that [[people/David|David]] behaved himself more wisely than all the servants of [[people/Saul|Saul]]; so that his name was much set by. ^30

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