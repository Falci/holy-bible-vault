---
type: chapter
book: John 
book_id: 43 
chapter: 2
verses: 25
---
# John 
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
The third day, there was a marriage in Cana of Galilee. Jesus' mother was there. ^1

[[people/YHVH|Jesus]] also was invited, with his disciples, to the marriage. ^2

When the wine ran out, Jesus' mother said to him, "They have no wine." ^3

[[people/YHVH|Jesus]] said to her, "Woman, what does that have to do with you and me? My hour has not yet come." ^4

His mother said to the servants, "Whatever he says to you, do it." ^5

Now there were six water pots of stone set there after the Jews' manner of purifying, containing two or three metretes{2 to 3 metretes is about 20 to 30 U. S. Gallons, 16 to 25 imperial gallons, or 75 to 115 litres.} apiece. ^6

[[people/YHVH|Jesus]] said to them, "Fill the water pots with water." They filled them up to the brim. ^7

He said to them, "Now draw some out, and take it to the ruler of the feast."  So they took it. ^8

When the ruler of the feast tasted the water now become wine, and didn't know where it came from (but the servants who had drawn the water knew), the ruler of the feast called the bridegroom, ^9

and said to him, "Everyone serves the good wine first, and when the guests have drunk freely, then that which is worse. You have kept the good wine until now!" ^10

This beginning of his signs [[people/YHVH|Jesus]] did in Cana of Galilee, and revealed his glory; and his disciples believed in him. ^11

After this, he went down to Capernaum, he, and his mother, his brothers, and his disciples; and they stayed there a few days. ^12

The Passover of the Jews was at hand, and [[people/YHVH|Jesus]] went up to Jerusalem. ^13

He found in the temple those who sold oxen, sheep, and doves, and the changers of money sitting. ^14

He made a whip of cords, and threw all out of the temple, both the sheep and the oxen; and he poured out the changers' money, and overthrew their tables. ^15

To those who sold the doves, he said, "Take these things out of here! Don't make my [[people/YHVH_2|Father]]'s house a marketplace!" ^16

His disciples remembered that it was written, "Zeal for your house will eat me up."{Psalm 69:9} ^17

The Jews therefore answered him, "What sign do you show us, seeing that you do these things?" ^18

[[people/YHVH|Jesus]] answered them, "Destroy this temple, and in three days I will raise it up." ^19

The Jews therefore said, "Forty-six years was this temple in building, and will you raise it up in three days?" ^20

But he spoke of the temple of his body. ^21

When therefore he was raised from the dead, his disciples remembered that he said this, and they believed the Scripture, and the word which [[people/YHVH|Jesus]] had said. ^22

Now when he was in Jerusalem at the Passover, during the feast, many believed in his name, observing his signs which he did. ^23

But [[people/YHVH|Jesus]] didn't trust himself to them, because he knew everyone, ^24

and because he didn't need for anyone to testify concerning man; for he himself knew what was in man. ^25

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