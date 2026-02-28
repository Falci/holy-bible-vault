---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 16
verses: 23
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
## Chapter 16
Yahweh said to [[people/Samuel_2|Samuel]], How long will you mourn for [[people/Saul|Saul]], seeing I have rejected him from being king over Israel? fill your horn with oil, and go:  I will send you to [[people/Jesse|Jesse]] the Bethlehemite; for I have provided me a king among his sons. ^1

[[people/Samuel_2|Samuel]] said, How can I go? if [[people/Saul|Saul]] hear it, he will kill me. Yahweh said, Take a heifer with you, and say, I am come to sacrifice to Yahweh. ^2

Call [[people/Jesse|Jesse]] to the sacrifice, and I will show you what you shall do: and you shall anoint to me him whom I name to you. ^3

[[people/Samuel_2|Samuel]] did that which Yahweh spoke, and came to Bethlehem. The elders of the city came to meet him trembling, and said, Come you peaceably? ^4

He said, Peaceably; I am come to sacrifice to Yahweh: sanctify yourselves, and come with me to the sacrifice. He sanctified [[people/Jesse|Jesse]] and his sons, and called them to the sacrifice. ^5

It happened, when they had come, that he looked at [[people/Eliab_3|Eliab]], and said, Surely Yahweh's anointed is before him. ^6

But Yahweh said to [[people/Samuel_2|Samuel]], "Don't look on his face, or on the height of his stature; because I have rejected him: for [Yahweh sees] not as man sees; for man looks at the outward appearance, but Yahweh looks at the heart." ^7

Then [[people/Jesse|Jesse]] called [[people/Abinadab_2|Abinadab]], and made him pass before [[people/Samuel_2|Samuel]]. He said, Neither has Yahweh chosen this. ^8

Then [[people/Jesse|Jesse]] made [[people/Shammah_2|Shammah]] to pass by.  He said, Neither has Yahweh chosen this. ^9

[[people/Jesse|Jesse]] made seven of his sons to pass before [[people/Samuel_2|Samuel]]. Samuel said to Jesse, Yahweh has not chosen these. ^10

[[people/Samuel_2|Samuel]] said to [[people/Jesse|Jesse]], Are here all your children? He said, There remains yet the youngest, and behold, he is keeping the sheep.  Samuel said to Jesse, Send and get him; for we will not sit down until he come here. ^11

He sent, and brought him in.  Now he was ruddy, and withal of a beautiful face, and goodly to look on. Yahweh said, Arise, anoint him; for this is he. ^12

Then [[people/Samuel_2|Samuel]] took the horn of oil, and anointed him in the midst of his brothers:  and the Spirit of Yahweh came mightily on [[people/David|David]] from that day forward.  So Samuel rose up, and went to Ramah. ^13

Now the Spirit of Yahweh departed from [[people/Saul|Saul]], and an evil spirit from Yahweh troubled him. ^14

[[people/Saul|Saul]]'s servants said to him, See now, an evil spirit from [[people/YHVH|God]] troubles you. ^15

Let our lord now command your servants who are before you, to seek out a man who is a skillful player on the harp: and it shall happen, when the evil spirit from [[people/YHVH|God]] is on you, that he shall play with his hand, and you shall be well. ^16

[[people/Saul|Saul]] said to his servants, Provide me now a man who can play well, and bring him to me. ^17

Then answered one of the young men, and said, Behold, I have seen a son of [[people/Jesse|Jesse]] the Bethlehemite, who is skillful in playing, and a mighty man of valor, and a man of war, and prudent in speech, and a comely person; and Yahweh is with him. ^18

Therefore [[people/Saul|Saul]] sent messengers to [[people/Jesse|Jesse]], and said, Send me [[people/David|David]] your son, who is with the sheep. ^19

[[people/Jesse|Jesse]] took a donkey loaded with bread, and a bottle of wine, and a kid, and sent them by [[people/David|David]] his son to [[people/Saul|Saul]]. ^20

[[people/David|David]] came to [[people/Saul|Saul]], and stood before him:  and he loved him greatly; and he became his armor bearer. ^21

[[people/Saul|Saul]] sent to [[people/Jesse|Jesse]], saying, Please let [[people/David|David]] stand before me; for he has found favor in my sight. ^22

It happened, when the [evil] spirit from [[people/YHVH|God]] was on [[people/Saul|Saul]], that [[people/David|David]] took the harp, and played with his hand: so Saul was refreshed, and was well, and the evil spirit departed from him. ^23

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