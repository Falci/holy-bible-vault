---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 16
verses: 23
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
## Chapter 16
When [[people/David|David]] was a little past the top [of the ascent], behold, [[people/Ziba|Ziba]] the servant of [[people/Mephibosheth|Mephibosheth]] met him, with a couple of donkeys saddled, and on them two hundred loaves of bread, and one hundred clusters of raisins, and one hundred summer fruits, and a bottle of wine. ^1

The king said to [[people/Ziba|Ziba]], What do you mean by these? Ziba said, The donkeys are for the king's household to ride on; and the bread and summer fruit for the young men to eat; and the wine, that such as are faint in the wilderness may drink. ^2

The king said, Where is your master's son?  [[people/Ziba|Ziba]] said to the king, Behold, he abides at Jerusalem; for he said, Today will the house of Israel restore me the kingdom of my father. ^3

Then said the king to [[people/Ziba|Ziba]], Behold, all that pertains to [[people/Mephibosheth|Mephibosheth]] is yours.  Ziba said, I do obeisance; let me find favor in your sight, my lord, O king. ^4

When king David came to Bahurim, behold, a man of the family of the house of [[people/Saul|Saul]] came out, whose name was [[people/Shimei_2|Shimei]], the son of [[people/Gera_3|Gera]]. He came out, and cursed still as he came. ^5

He cast stones at [[people/David|David]], and at all the servants of king David: and all the people and all the mighty men were on his right hand and on his left. ^6

Thus said [[people/Shimei_2|Shimei]] when he cursed, Be gone, be gone, you man of blood, and base fellow: ^7

Yahweh has returned on you all the blood of the house of [[people/Saul|Saul]], in whose place you have reigned; and Yahweh has delivered the kingdom into the hand of [[people/Absalom|Absalom]] your son; and behold, you are [taken] in your own mischief, because you are a man of blood. ^8

Then said [[people/Abishai|Abishai]] the son of [[people/Zeruiah|Zeruiah]] to the king, "Why should this dead dog curse my lord the king? Please let me go over and take off his head." ^9

The king said, What have I to do with you, you sons of [[people/Zeruiah|Zeruiah]]?  Because he curses, and because Yahweh has said to him, Curse [[people/David|David]]; who then shall say, Why have you done so? ^10

[[people/David|David]] said to [[people/Abishai|Abishai]], and to all his servants, Behold, my son, who came forth from my bowels, seeks my life: how much more [may] this Benjamite now [do it]? let him alone, and let him curse; for Yahweh has invited him. ^11

It may be that Yahweh will look on the wrong done to me, and that Yahweh will requite me good for [his] cursing of me this day. ^12

So [[people/David|David]] and his men went by the way; and [[people/Shimei_2|Shimei]] went along on the hillside over against him, and cursed as he went, and threw stones at him, and cast dust. ^13

The king, and all the people who were with him, came weary; and he refreshed himself there. ^14

[[people/Absalom|Absalom]], and all the people, the men of Israel, came to Jerusalem, and [[people/Ahithophel|Ahithophel]] with him. ^15

It happened, when [[people/Hushai|Hushai]] the Archite, [[people/David|David]]'s friend, was come to [[people/Absalom|Absalom]], that Hushai said to Absalom, [Long] live the king, [Long] live the king. ^16

[[people/Absalom|Absalom]] said to [[people/Hushai|Hushai]], Is this your kindness to your friend? Why didn't you go with your friend? ^17

[[people/Hushai|Hushai]] said to [[people/Absalom|Absalom]], No; but whom Yahweh, and this people, and all the men of Israel have chosen, his will I be, and with him will I abide. ^18

Again, whom should I serve?  Shouldn't I serve in the presence of his son? as I have served in your father's presence, so will I be in your presence. ^19

Then said [[people/Absalom|Absalom]] to [[people/Ahithophel|Ahithophel]], Give your counsel what we shall do. ^20

[[people/Ahithophel|Ahithophel]] said to [[people/Absalom|Absalom]], Go in to your father's concubines, that he has left to keep the house; and all Israel will hear that you are abhorred of your father:  then will the hands of all who are with you be strong. ^21

So they spread [[people/Absalom|Absalom]] a tent on the top of the house; and Absalom went in to his father's concubines in the sight of all Israel. ^22

The counsel of [[people/Ahithophel|Ahithophel]], which he gave in those days, was as if a man inquired at the oracle of [[people/YHVH|God]]:  so was all the counsel of Ahithophel both with [[people/David|David]] and with [[people/Absalom|Absalom]]. ^23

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