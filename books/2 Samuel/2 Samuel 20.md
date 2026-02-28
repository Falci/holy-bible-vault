---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 20
verses: 26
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
## Chapter 20
There happened to be there a base fellow, whose name was [[people/Sheba_4|Sheba]], the son of [[people/Bichri|Bichri]], a Benjamite:  and he blew the trumpet, and said, We have no portion in [[people/David|David]], neither have we inheritance in [[people/David|the son of Jesse]]:  every man to his tents, Israel. ^1

So all the men of Israel went up from following [[people/David|David]], and followed [[people/Sheba_4|Sheba]] the son of [[people/Bichri|Bichri]]; but the men of Judah joined with their king, from the Jordan even to Jerusalem. ^2

[[people/David|David]] came to his house at Jerusalem; and the king took the ten women his concubines, whom he had left to keep the house, and put them in custody, and provided them with sustenance, but didn't go in to them.  So they were shut up to the day of their death, living in widowhood. ^3

Then said the king to [[people/Amasa|Amasa]], Call me the men of Judah together within three days, and be here present. ^4

So [[people/Amasa|Amasa]] went to call [the men of] Judah together; but he stayed longer than the set time which he had appointed him. ^5

[[people/David|David]] said to [[people/Abishai|Abishai]], Now will [[people/Sheba_4|Sheba]] the son of [[people/Bichri|Bichri]] do us more harm than did [[people/Absalom|Absalom]]:  take your lord's servants, and pursue after him, lest he get him fortified cities, and escape out of our sight. ^6

There went out after him [[people/Joab|Joab]]'s men, and the Cherethites and the Pelethites, and all the mighty men; and they went out of Jerusalem, to pursue after [[people/Sheba_4|Sheba]] the son of [[people/Bichri|Bichri]]. ^7

When they were at the great stone which is in Gibeon, [[people/Amasa|Amasa]] came to meet them.  [[people/Joab|Joab]] was girded with his apparel of war that he had put on, and thereon was a sash with a sword fastened on his waist in its sheath; and as he went forth it fell out. ^8

[[people/Joab|Joab]] said to [[people/Amasa|Amasa]], Is it well with you, my brother? Joab took Amasa by the beard with his right hand to kiss him. ^9

But [[people/Amasa|Amasa]] took no heed to the sword that was in [[people/Joab|Joab]]'s hand: so he struck him therewith in the body, and shed out his bowels to the ground, and didn't strike him again; and he died. Joab and [[people/Abishai|Abishai]] his brother pursued after [[people/Sheba_4|Sheba]] the son of [[people/Bichri|Bichri]]. ^10

There stood by him one of [[people/Joab|Joab]]'s young men, and said, He who favors Joab, and he who is for [[people/David|David]], let him follow Joab. ^11

[[people/Amasa|Amasa]] lay wallowing in his blood in the midst of the highway. When the man saw that all the people stood still, he carried Amasa out of the highway into the field, and cast a garment over him, when he saw that everyone who came by him stood still. ^12

When he was removed out of the highway, all the people went on after [[people/Joab|Joab]], to pursue after [[people/Sheba_4|Sheba]] the son of [[people/Bichri|Bichri]]. ^13

He went through all the tribes of Israel to Abel, and to Beth Maacah, and all the Berites:  and they were gathered together, and went also after him. ^14

They came and besieged him in Abel of Beth Maacah, and they cast up a mound against the city, and it stood against the rampart; and all the people who were with [[people/Joab|Joab]] battered the wall, to throw it down. ^15

Then cried a wise woman out of the city, "Hear, hear! Please say to [[people/Joab|Joab]], 'Come near here, that I may speak with you.'" ^16

He came near to her; and the woman said, Are you [[people/Joab|Joab]]?  He answered, I am.  Then she said to him, Hear the words of your handmaid. He answered, I do hear. ^17

Then she spoke, saying, They were wont to speak in old time, saying, They shall surely ask [counsel] at Abel: and so they ended [the matter]. ^18

I am of those who are peaceable and faithful in Israel: you seek to destroy a city and a mother in Israel: why will you swallow up the inheritance of Yahweh? ^19

[[people/Joab|Joab]] answered, Far be it, far be it from me, that I should swallow up or destroy. ^20

The matter is not so:  but a man of the hill country of Ephraim, [[people/Sheba_4|Sheba]] the son of [[people/Bichri|Bichri]] by name, has lifted up his hand against the king, even against David; deliver him only, and I will depart from the city. The woman said to [[people/Joab|Joab]], Behold, his head shall be thrown to you over the wall. ^21

Then the woman went to all the people in her wisdom. They cut off the head of [[people/Sheba_4|Sheba]] the son of [[people/Bichri|Bichri]], and threw it out to [[people/Joab|Joab]].  He blew the trumpet, and they were dispersed from the city, every man to his tent. Joab returned to Jerusalem to the king. ^22

Now [[people/Joab|Joab]] was over all the army of Israel; and [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]] was over the Cherethites and over the Pelethites; ^23

and [[people/Adoram|Adoram]] was over the men subject to forced labor; and [[people/Jehoshaphat|Jehoshaphat]] the son of [[people/Ahilud|Ahilud]] was the recorder; ^24

and [[people/Sheva|Sheva]] was scribe; and [[people/Zadok|Zadok]] and [[people/Abiathar|Abiathar]] were priests; ^25

and also [[people/Ira|Ira]] the Jairite was chief minister to [[people/David|David]]. ^26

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