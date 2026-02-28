---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 10
verses: 19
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
## Chapter 10
[[people/Rehoboam|Rehoboam]] went to Shechem; for all Israel were come to Shechem to make him king. ^1

It happened, when [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]] heard of it, (for he was in Egypt, where he had fled from the presence of king Solomon), that Jeroboam returned out of Egypt. ^2

They sent and called him; and [[people/Jeroboam|Jeroboam]] and all Israel came, and they spoke to [[people/Rehoboam|Rehoboam]], saying, ^3

Your father made our yoke grievous:  now therefore make you the grievous service of your father, and his heavy yoke which he put on us, lighter, and we will serve you. ^4

He said to them, Come again to me after three days. The people departed. ^5

[[people/Rehoboam|King Rehoboam]] took counsel with the old men, who had stood before [[people/Solomon|Solomon]] his father while he yet lived, saying, What counsel give you me to return answer to this people? ^6

They spoke to him, saying, If you are kind to this people, and please them, and speak good words to them, then they will be your servants forever. ^7

But he forsook the counsel of the old men which they had given him, and took counsel with the young men who had grown up with him, who stood before him. ^8

He said to them, What counsel give you, that we may return answer to this people, who have spoken to me, saying, Make the yoke that your father did put on us lighter? ^9

The young men who had grown up with him spoke to him, saying, Thus shall you tell the people who spoke to you, saying, Your father made our yoke heavy, but make you it lighter to us; thus shall you say to them, My little finger is thicker than my father's waist. ^10

Now whereas my father did lade you with a heavy yoke, I will add to your yoke:  my father chastised you with whips, but I [will chastise you] with scorpions. ^11

So [[people/Jeroboam|Jeroboam]] and all the people came to [[people/Rehoboam|Rehoboam]] the third day, as the king bade, saying, Come to me again the third day. ^12

The king answered them roughly; and king Rehoboam forsook the counsel of the old men, ^13

and spoke to them after the counsel of the young men, saying, My father made your yoke heavy, but I will add thereto: my father chastised you with whips, but I [will chastise you] with scorpions. ^14

So the king didn't listen to the people; for it was brought about of [[people/YHVH|God]], that Yahweh might establish his word, which he spoke by [[people/Ahijah|Ahijah]] [[people/Ahijah|the Shilonite]] to [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]]. ^15

When all Israel saw that the king didn't listen to them, the people answered the king, saying, What portion have we in [[people/David|David]]? neither have we inheritance in [[people/David|the son of Jesse]]: every man to your tents, Israel:  now see to your own house, David. So all Israel departed to their tents. ^16

But as for the children of [[people/Jacob|Israel]] who lived in the cities of Judah, [[people/Rehoboam|Rehoboam]] reigned over them. ^17

Then king Rehoboam sent [[people/Adoram|Hadoram]], who was over the men subject to forced labor; and the children of Israel stoned him to death with stones.  [[people/Rehoboam|King Rehoboam]] made speed to get him up to his chariot, to flee to Jerusalem. ^18

So Israel rebelled against the house of [[people/David|David]] to this day. ^19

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