---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 10
verses: 19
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
## Chapter 10
It happened after this, that the king of the children of Ammon died, and [[people/Hanun|Hanun]] his son reigned in his place. ^1

[[people/David|David]] said, I will show kindness to [[people/Hanun|Hanun]] the son of [[people/Nahash|Nahash]], as his father shown kindness to me.  So David sent by his servants to comfort him concerning his father. David's servants came into the land of the children of Ammon. ^2

But the princes of the children of Ammon said to [[people/Hanun|Hanun]] their lord, Do you think that [[people/David|David]] honors your father, in that he has sent comforters to you?  Hasn't David sent his servants to you to search the city, and to spy it out, and to overthrow it? ^3

So [[people/Hanun|Hanun]] took [[people/David|David]]'s servants, and shaved off the one half of their beards, and cut off their garments in the middle, even to their buttocks, and sent them away. ^4

When they told it to [[people/David|David]], he sent to meet them; for the men were greatly ashamed.  The king said, Wait at Jericho until your beards be grown, and then return. ^5

When the children of [[people/Ben-ammi|Ammon]] saw that they were become odious to [[people/David|David]], the children of Ammon sent and hired the Syrians of Beth Rehob, and the Syrians of Zobah, twenty thousand footmen, and the king of Maacah with one thousand men, and the men of Tob twelve thousand men. ^6

When [[people/David|David]] heard of it, he sent [[people/Joab|Joab]], and all the army of the mighty men. ^7

The children of [[people/Ben-ammi|Ammon]] came out, and put the battle in array at the entrance of the gate:  and the Syrians of Zobah and of Rehob, and the men of Tob and Maacah, were by themselves in the field. ^8

Now when [[people/Joab|Joab]] saw that the battle was set against him before and behind, he chose of all the choice men of Israel, and put them in array against the Syrians: ^9

The rest of the people he committed into the hand of [[people/Abishai|Abishai]] his brother; and he put them in array against the children of [[people/Ben-ammi|Ammon]]. ^10

He said, If the Syrians be too strong for me, then you shall help me; but if the children of [[people/Ben-ammi|Ammon]] be too strong for you, then I will come and help you. ^11

Be of good courage, and let us play the man for our people, and for the cities of our [[people/YHVH|God]]:  and Yahweh do that which seems him good. ^12

So [[people/Joab|Joab]] and the people who were with him drew near to the battle against the Syrians:  and they fled before him. ^13

When the children of [[people/Ben-ammi|Ammon]] saw that the Syrians were fled, they likewise fled before Abishai, and entered into the city. Then [[people/Joab|Joab]] returned from the children of Ammon, and came to Jerusalem. ^14

When the Syrians saw that they were put to the worse before Israel, they gathered themselves together. ^15

Hadarezer sent, and brought out the Syrians who were beyond the River:  and they came to Helam, with [[people/Shobach|Shobach]] the captain of the army of Hadarezer at their head. ^16

It was told [[people/David|David]]; and he gathered all Israel together, and passed over the Jordan, and came to Helam.  The Syrians set themselves in array against David, and fought with him. ^17

The Syrians fled before Israel; and [[people/David|David]] killed of the Syrians [the men of] seven hundred chariots, and forty thousand horsemen, and struck [[people/Shobach|Shobach]] the captain of their army, so that he died there. ^18

When all the kings who were servants to Hadarezer saw that they were put to the worse before Israel, they made peace with Israel, and served them.  So the Syrians feared to help the children of [[people/Ben-ammi|Ammon]] any more. ^19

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