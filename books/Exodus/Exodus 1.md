---
type: chapter
book: Exodus 
book_id: 2 
chapter: 1
verses: 22
---
# Exodus 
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
## Chapter 1
Now these are the names of the sons of [[people/Jacob|Israel]], who came into Egypt (every man and his household came with [[people/Jacob|Jacob]]): ^1

[[people/Reuben|Reuben]], [[people/Simeon|Simeon]], [[people/Levi|Levi]], and [[people/Judah|Judah]], ^2

[[people/Issachar|Issachar]], [[people/Zebulun|Zebulun]], and [[people/Benjamin|Benjamin]], ^3

[[people/Dan|Dan]] and [[people/Naphtali|Naphtali]], [[people/Gad|Gad]] and [[people/Asher|Asher]]. ^4

All the souls who came out of [[people/Jacob|Jacob]]'s body were seventy souls, and [[people/Joseph|Joseph]] was in Egypt already. ^5

[[people/Joseph|Joseph]] died, as did all his brothers, and all that generation. ^6

The children of [[people/Jacob|Israel]] were fruitful, and increased abundantly, and multiplied, and grew exceedingly mighty; and the land was filled with them. ^7

Now there arose a new king over Egypt, who didn't know [[people/Joseph|Joseph]]. ^8

He said to his people, "Behold, the people of the children of [[people/Jacob|Israel]] are more and mightier than we. ^9

Come, let us deal wisely with them, lest they multiply, and it happen that when any war breaks out, they also join themselves to our enemies, and fight against us, and escape out of the land." ^10

Therefore they set taskmasters over them to afflict them with their burdens.  They built storage cities for [[people/Pharaoh_3|Pharaoh]]:  Pithom and Raamses. ^11

But the more they afflicted them, the more they multiplied and the more they spread out.  They were grieved because of the children of [[people/Jacob|Israel]]. ^12

The Egyptians ruthlessly made the children of [[people/Jacob|Israel]] serve, ^13

and they made their lives bitter with hard service, in mortar and in brick, and in all manner of service in the field, all their service, in which they ruthlessly made them serve. ^14

The king of Egypt spoke to the Hebrew midwives, of whom the name of the one was [[people/Shiphrah|Shiphrah]], and the name of the other [[people/Puah|Puah]], ^15

and he said, "When you perform the duty of a midwife to the Hebrew women, and see them on the birth stool; if it is a son, then you shall kill him; but if it is a daughter, then she shall live." ^16

But the midwives feared [[people/YHVH|God]], and didn't do what the king of Egypt commanded them, but saved the baby boys alive. ^17

The king of Egypt called for the midwives, and said to them, "Why have you done this thing, and have saved the boys alive?" ^18

The midwives said to [[people/Pharaoh_3|Pharaoh]], "Because the Hebrew women aren't like the Egyptian women; for they are vigorous, and give birth before the midwife comes to them." ^19

[[people/YHVH|God]] dealt well with the midwives, and the people multiplied, and grew very mighty. ^20

It happened, because the midwives feared [[people/YHVH|God]], that he gave them families. ^21

[[people/Pharaoh_3|Pharaoh]] charged all his people, saying, "You shall cast every son who is born into the river, and every daughter you shall save alive." ^22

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