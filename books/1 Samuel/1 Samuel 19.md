---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 19
verses: 24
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
## Chapter 19
[[people/Saul|Saul]] spoke to [[people/Jonathan_2|Jonathan]] his son, and to all his servants, that they should kill [[people/David|David]].  But Jonathan, Saul's son, delighted much in David. ^1

[[people/Jonathan_2|Jonathan]] told [[people/David|David]], saying, [[people/Saul|Saul]] my father seeks to kill you: now therefore, please take care of yourself in the morning, and live in a secret place, and hide yourself: ^2

and I will go out and stand beside my father in the field where you are, and I will commune with my father of you; and if I see anything, I will tell you. ^3

[[people/Jonathan_2|Jonathan]] spoke good of [[people/David|David]] to [[people/Saul|Saul]] his father, and said to him, Don't let the king sin against his servant, against David; because he has not sinned against you, and because his works have been very good toward you: ^4

for he put his life in his hand, and struck the Philistine, and Yahweh worked a great victory for all Israel:  you saw it, and did rejoice; why then will you sin against innocent blood, to kill [[people/David|David]] without a cause? ^5

[[people/Saul|Saul]] listened to the voice of [[people/Jonathan_2|Jonathan]]:  and Saul swore, As Yahweh lives, he shall not be put to death. ^6

[[people/Jonathan_2|Jonathan]] called [[people/David|David]], and Jonathan showed him all those things. Jonathan brought David to [[people/Saul|Saul]], and he was in his presence, as before. ^7

There was war again:  and [[people/David|David]] went out, and fought with the Philistines, and killed them with a great slaughter; and they fled before him. ^8

An evil spirit from Yahweh was on [[people/Saul|Saul]], as he sat in his house with his spear in his hand; and [[people/David|David]] was playing with his hand. ^9

[[people/Saul|Saul]] sought to strike [[people/David|David]] even to the wall with the spear; but he slipped away out of Saul's presence, and he struck the spear into the wall:  and David fled, and escaped that night. ^10

[[people/Saul|Saul]] sent messengers to [[people/David|David]]'s house, to watch him, and to kill him in the morning:  and [[people/Michal|Michal]], David's wife, told him, saying, If you don't save your life tonight, tomorrow you will be slain. ^11

So [[people/Michal|Michal]] let [[people/David|David]] down through the window:  and he went, and fled, and escaped. ^12

[[people/Michal|Michal]] took the teraphim, and laid it in the bed, and put a pillow of goats' [hair] at the head of it, and covered it with the clothes. ^13

When [[people/Saul|Saul]] sent messengers to take [[people/David|David]], she said, He is sick. ^14

[[people/Saul|Saul]] sent the messengers to see [[people/David|David]], saying, Bring him up to me in the bed, that I may kill him. ^15

When the messengers came in, behold, the teraphim was in the bed, with the pillow of goats' [hair] at the head of it. ^16

[[people/Saul|Saul]] said to [[people/Michal|Michal]], Why have you deceived me thus, and let my enemy go, so that he is escaped?  Michal answered Saul, He said to me, Let me go; why should I kill you? ^17

Now [[people/David|David]] fled, and escaped, and came to [[people/Samuel_2|Samuel]] to Ramah, and told him all that [[people/Saul|Saul]] had done to him.  He and Samuel went and lived in Naioth. ^18

It was told [[people/Saul|Saul]], saying, Behold, [[people/David|David]] is at Naioth in Ramah. ^19

[[people/Saul|Saul]] sent messengers to take [[people/David|David]]:  and when they saw the company of the prophets prophesying, and [[people/Samuel_2|Samuel]] standing as head over them, the Spirit of [[people/YHVH|God]] came on the messengers of Saul, and they also prophesied. ^20

When it was told [[people/Saul|Saul]], he sent other messengers, and they also prophesied.  Saul sent messengers again the third time, and they also prophesied. ^21

Then went he also to Ramah, and came to the great well that is in Secu:  and he asked and said, Where are [[people/Samuel_2|Samuel]] and [[people/David|David]]?  One said, Behold, they are at Naioth in Ramah. ^22

He went there to Naioth in Ramah:  and the Spirit of [[people/YHVH|God]] came on him also, and he went on, and prophesied, until he came to Naioth in Ramah. ^23

He also stripped off his clothes, and he also prophesied before [[people/Samuel_2|Samuel]], and lay down naked all that day and all that night. Therefore they say, "Is [[people/Saul|Saul]] also among the prophets?" ^24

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