---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 21
verses: 15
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
## Chapter 21
Then came [[people/David|David]] to Nob to [[people/Ahimelech|Ahimelech]] the priest: and Ahimelech came to meet David trembling, and said to him, Why are you alone, and no man with you? ^1

[[people/David|David]] said to [[people/Ahimelech|Ahimelech]] the priest, The king has commanded me a business, and has said to me, Let no man know anything of the business about which I send you, and what I have commanded you: and I have appointed the young men to such and such a place. ^2

Now therefore what is under your hand? give me five loaves of bread in my hand, or whatever there is present. ^3

The priest answered [[people/David|David]], and said, There is no common bread under my hand, but there is holy bread; if only the young men have kept themselves from women. ^4

[[people/David|David]] answered the priest, and said to him, Of a truth women have been kept from us about these three days; when I came out, the vessels of the young men were holy, though it was but a common journey; how much more then today shall their vessels be holy? ^5

So the priest gave him holy [bread]; for there was no bread there but the show bread, that was taken from before Yahweh, to put hot bread in the day when it was taken away. ^6

Now a certain man of the servants of [[people/Saul|Saul]] was there that day, detained before Yahweh; and his name was [[people/Doeg|Doeg]] the Edomite, the best of the herdsmen who belonged to Saul. ^7

[[people/David|David]] said to [[people/Ahimelech|Ahimelech]], Isn't there here under your hand spear or sword? for I have neither brought my sword nor my weapons with me, because the king's business required haste. ^8

The priest said, The sword of [[people/Goliath|Goliath]] the Philistine, whom you killed in the valley of Elah, behold, it is here wrapped in a cloth behind the ephod:  if you will take that, take it; for there is no other except that here. [[people/David|David]] said, There is none like that; give it me. ^9

[[people/David|David]] arose, and fled that day for fear of [[people/Saul|Saul]], and went to [[people/Achish|Achish]] the king of Gath. ^10

The servants of [[people/Achish|Achish]] said to him, "Isn't this [[people/David|David]] the king of the land?  Didn't they sing one to another about him in dances, saying, '[[people/Saul|Saul]] has slain his thousands, David his ten thousands?'" ^11

[[people/David|David]] laid up these words in his heart, and was very afraid of [[people/Achish|Achish]] the king of Gath. ^12

He changed his behavior before them, and feigned himself mad in their hands, and scrabbled on the doors of the gate, and let his spittle fall down on his beard. ^13

Then said [[people/Achish|Achish]] to his servants, Look, you see the man is mad; why then have you brought him to me? ^14

Do I lack madmen, that you have brought this fellow to play the madman in my presence? shall this fellow come into my house? ^15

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