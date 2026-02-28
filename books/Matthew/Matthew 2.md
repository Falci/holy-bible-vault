---
type: chapter
book: Matthew 
book_id: 40 
chapter: 2
verses: 23
---
# Matthew 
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
## Chapter 2
Now when [[people/YHVH|Jesus]] was born in Bethlehem of Judea in the days of [[people/Herod|Herod]] the king, behold, wise men{The word for "wise men" (magoi) can also mean teachers, scientists, physicians, astrologers, seers, interpreters of dreams, or sorcerers.} from the east came to Jerusalem, saying, ^1

"Where is he who is born [[people/YHVH|King of the Jews]]?  For we saw his star in the east, and have come to worship him." ^2

When [[people/Herod|Herod]] the king heard it, he was troubled, and all Jerusalem with him. ^3

Gathering together all the chief priests and scribes of the people, he asked them where the Christ would be born. ^4

They said to him, "In Bethlehem of Judea, for thus it is written through the prophet, ^5

'You Bethlehem, land of Judah, are in no way least among the princes of Judah:  for out of you shall come forth a governor, who shall shepherd my people, Israel.'"{Micah 5:2} ^6

Then [[people/Herod|Herod]] secretly called the wise men, and learned from them exactly what time the star appeared. ^7

He sent them to Bethlehem, and said, "Go and search diligently for the young child.  When you have found him, bring me word, so that I also may come and worship him." ^8

They, having heard the king, went their way; and behold, the star, which they saw in the east, went before them, until it came and stood over where the young child was. ^9

When they saw the star, they rejoiced with exceedingly great joy. ^10

They came into the house and saw the young child with [[people/Mary|Mary]], his mother, and they fell down and worshiped him. Opening their treasures, they offered to him gifts: gold, frankincense, and myrrh. ^11

Being warned in a dream that they shouldn't return to [[people/Herod|Herod]], they went back to their own country another way. ^12

Now when they had departed, behold, an angel of the [[people/YHVH|Lord]] appeared to [[people/Joseph_6|Joseph]] in a dream, saying, "Arise and take the young child and his mother, and flee into Egypt, and stay there until I tell you, for [[people/Herod|Herod]] will seek the young child to destroy him." ^13

He arose and took the young child and his mother by night, and departed into Egypt, ^14

and was there until the death of [[people/Herod|Herod]]; that it might be fulfilled which was spoken by the [[people/YHVH|Lord]] through the prophet, saying, "Out of Egypt I called my son."{Hosea 11:1} ^15

Then [[people/Herod|Herod]], when he saw that he was mocked by the wise men, was exceedingly angry, and sent out, and killed all the male children who were in Bethlehem and in all the surrounding countryside, from two years old and under, according to the exact time which he had learned from the wise men. ^16

Then that which was spoken by [[people/Jeremiah_6|Jeremiah]] the prophet was fulfilled, saying, ^17

"A voice was heard in Ramah, lamentation, weeping and great mourning, [[people/Rachel|Rachel]] weeping for her children; she wouldn't be comforted, because they are no more."{Jeremiah 31:15} ^18

But when [[people/Herod|Herod]] was dead, behold, an angel of the [[people/YHVH|Lord]] appeared in a dream to [[people/Joseph_6|Joseph]] in Egypt, saying, ^19

"Arise and take the young child and his mother, and go into the land of Israel, for those who sought the young child's life are dead." ^20

He arose and took the young child and his mother, and came into the land of Israel. ^21

But when he heard that [[people/Archelaus|Archelaus]] was reigning over Judea in the place of his father, [[people/Herod|Herod]], he was afraid to go there. Being warned in a dream, he withdrew into the region of Galilee, ^22

and came and lived in a city called Nazareth; that it might be fulfilled which was spoken through the prophets: "He will be called a [[people/YHVH|Nazarene]]." ^23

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