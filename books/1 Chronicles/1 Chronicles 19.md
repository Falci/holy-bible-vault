---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 19
verses: 19
---
# 1 Chronicles 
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
It happened after this, that [[people/Nahash|Nahash]] the king of the children of Ammon died, and his son reigned in his place. ^1

[[people/David|David]] said, I will show kindness to [[people/Hanun|Hanun]] the son of [[people/Nahash|Nahash]], because his father shown kindness to me. So David sent messengers to comfort him concerning his father. David's servants came into the land of the children of Ammon to Hanun, to comfort him. ^2

But the princes of the children of Ammon said to [[people/Hanun|Hanun]], Think you that [[people/David|David]] does honor your father, in that he has sent comforters to you?  Aren't his servants come to you to search, and to overthrow, and to spy out the land? ^3

So [[people/Hanun|Hanun]] took [[people/David|David]]'s servants, and shaved them, and cut off their garments in the middle, even to their buttocks, and sent them away. ^4

Then there went certain persons, and told [[people/David|David]] how the men were served.  He sent to meet them; for the men were greatly ashamed.  The king said, Stay at Jericho until your beards be grown, and then return. ^5

When the children of Ammon saw that they had made themselves odious to [[people/David|David]], [[people/Hanun|Hanun]] and the children of Ammon sent one thousand talents of silver to hire them chariots and horsemen out of Mesopotamia, and out of Arammaacah, and out of Zobah. ^6

So they hired them thirty-two thousand chariots, and the king of Maacah and his people, who came and encamped before Medeba. The children of [[people/Ben-ammi|Ammon]] gathered themselves together from their cities, and came to battle. ^7

When [[people/David|David]] heard of it, he sent [[people/Joab|Joab]], and all the army of the mighty men. ^8

The children of [[people/Ben-ammi|Ammon]] came out, and put the battle in array at the gate of the city:  and the kings who had come were by themselves in the field. ^9

Now when [[people/Joab|Joab]] saw that the battle was set against him before and behind, he chose of all the choice men of Israel, and put them in array against the Syrians. ^10

The rest of the people he committed into the hand of Abishai his brother; and they put themselves in array against the children of [[people/Ben-ammi|Ammon]]. ^11

He said, If the Syrians be too strong for me, then you shall help me; but if the children of [[people/Ben-ammi|Ammon]] be too strong for you, then I will help you. ^12

Be of good courage, and let us play the man for our people, and for the cities of our [[people/YHVH|God]]:  and Yahweh do that which seems him good. ^13

So [[people/Joab|Joab]] and the people who were with him drew near before the Syrians to the battle; and they fled before him. ^14

When the children of [[people/Ben-ammi|Ammon]] saw that the Syrians were fled, they likewise fled before Abishai his brother, and entered into the city.  Then [[people/Joab|Joab]] came to Jerusalem. ^15

When the Syrians saw that they were put to the worse before Israel, they sent messengers, and drew forth the Syrians who were beyond the River, with [[people/Shobach|Shophach]] the captain of the army of Hadarezer at their head. ^16

It was told [[people/David|David]]; and he gathered all Israel together, and passed over the Jordan, and came on them, and set the battle in array against them.  So when David had put the battle in array against the Syrians, they fought with him. ^17

The Syrians fled before Israel; and [[people/David|David]] killed of the Syrians [the men of] seven thousand chariots, and forty thousand footmen, and killed [[people/Shobach|Shophach]] the captain of the army. ^18

When the servants of Hadarezer saw that they were put to the worse before Israel, they made peace with [[people/David|David]], and served him: neither would the Syrians help the children of [[people/Ben-ammi|Ammon]] any more. ^19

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