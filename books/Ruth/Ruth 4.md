---
type: chapter
book: Ruth 
book_id: 8 
chapter: 4
verses: 22
---
# Ruth 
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
## Chapter 4
Now [[people/Boaz|Boaz]] went up to the gate, and sat him down there: and behold, the near kinsman of whom Boaz spoke came by; to whom he said, Ho, such a one! turn aside, sit down here. He turned aside, and sat down. ^1

He took ten men of the elders of the city, and said, Sit you down here.  They sat down. ^2

He said to the near kinsman, [[people/Naomi|Naomi]], who has come back out of the country of Moab, is selling the parcel of land, which was our brother [[people/Elimelech|Elimelech]]'s: ^3

I thought to disclose it to you, saying, Buy it before those who sit here, and before the elders of my people. If you will redeem it, redeem it:  but if you will not redeem it, then tell me, that I may know; for there is none to redeem it besides you; and I am after you. He said, I will redeem it. ^4

Then said [[people/Boaz|Boaz]], What day you buy the field of the hand of [[people/Naomi|Naomi]], you must buy it also of [[people/Ruth|Ruth]] the Moabitess, the wife of the dead, to raise up the name of the dead on his inheritance. ^5

The near kinsman said, I can't redeem it for myself, lest I mar my own inheritance:  take my right of redemption on you; for I can't redeem it. ^6

Now this was [the custom] in former time in Israel concerning redeeming and concerning exchanging, to confirm all things: a man drew off his shoe, and gave it to his neighbor; and this was the [manner of] attestation in Israel. ^7

So the near kinsman said to [[people/Boaz|Boaz]], Buy it for yourself. He drew off his shoe. ^8

[[people/Boaz|Boaz]] said to the elders, and to all the people, You are witnesses this day, that I have bought all that was [[people/Elimelech|Elimelech]]'s, and all that was [[people/Chilion|Chilion]]'s and [[people/Mahlon|Mahlon]]'s, of the hand of [[people/Naomi|Naomi]]. ^9

Moreover [[people/Ruth|Ruth]] the Moabitess, the wife of [[people/Mahlon|Mahlon]], have I purchased to be my wife, to raise up the name of the dead on his inheritance, that the name of the dead not be cut off from among his brothers, and from the gate of his place: you are witnesses this day. ^10

All the people who were in the gate, and the elders, said, We are witnesses.  Yahweh make the woman who has come into your house like [[people/Rachel|Rachel]] and like [[people/Leah|Leah]], which two built the house of Israel: and do you worthily in Ephrathah, and be famous in Bethlehem: ^11

and let your house be like the house of [[people/Perez|Perez]], whom [[people/Tamar|Tamar]] bore to [[people/Judah|Judah]], of the seed which Yahweh shall give you of this young woman. ^12

So [[people/Boaz|Boaz]] took [[people/Ruth|Ruth]], and she became his wife; and he went in to her, and Yahweh gave her conception, and she bore a son. ^13

The women said to [[people/Naomi|Naomi]], Blessed be Yahweh, who has not left you this day without a near kinsman; and let his name be famous in Israel. ^14

He shall be to you a restorer of life, and sustain you in your old age, for your daughter-in-law, who loves you, who is better to you than seven sons, has borne him. ^15

[[people/Naomi|Naomi]] took the child, and laid it in her bosom, and became nurse to it. ^16

The women her neighbors gave it a name, saying, There is a son born to [[people/Naomi|Naomi]]; and they named him [[people/Obed|Obed]]:  he is the father of [[people/Jesse|Jesse]], the father of [[people/David|David]]. ^17

Now this is the history of the generations of [[people/Perez|Perez]]:  Perez became the father of [[people/Hezron_2|Hezron]], ^18

and [[people/Hezron_2|Hezron]] became the father of [[people/Ram|Ram]], and Ram became the father of [[people/Amminadab|Amminadab]], ^19

and [[people/Amminadab|Amminadab]] became the father of [[people/Nahshon|Nahshon]], and Nahshon became the father of [[people/Salmon|Salmon]], ^20

and [[people/Salmon|Salmon]] became the father of [[people/Boaz|Boaz]], and Boaz became the father of [[people/Obed|Obed]], ^21

and [[people/Obed|Obed]] became the father of [[people/Jesse|Jesse]], and Jesse became the father of [[people/David|David]]. ^22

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