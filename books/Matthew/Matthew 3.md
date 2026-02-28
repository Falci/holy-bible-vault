---
type: chapter
book: Matthew 
book_id: 40 
chapter: 3
verses: 17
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
## Chapter 3
In those days, John the Baptizer came, preaching in the wilderness of Judea, saying, ^1

"Repent, for the Kingdom of Heaven is at hand!" ^2

For this is he who was spoken of by [[people/Isaiah|Isaiah]] the prophet, saying, "The voice of one crying in the wilderness, make ready the way of the Lord.  Make his paths straight."{Isaiah 40:3} ^3

Now [[people/John|John]] himself wore clothing made of camel's hair, with a leather belt around his waist.  His food was locusts and wild honey. ^4

Then people from Jerusalem, all of Judea, and all the region around the Jordan went out to him. ^5

They were baptized{or, immersed} by him in the Jordan, confessing their sins. ^6

But when he saw many of the Pharisees and Sadducees coming for his baptism,{or, immersion} he said to them, "You offspring of vipers, who warned you to flee from the wrath to come? ^7

Therefore bring forth fruit worthy of repentance! ^8

Don't think to yourselves, 'We have [[people/Abram|Abraham]] for our father,' for I tell you that [[people/YHVH|God]] is able to raise up children to Abraham from these stones. ^9

"Even now the axe lies at the root of the trees. Therefore, every tree that doesn't bring forth good fruit is cut down, and cast into the fire. ^10

I indeed baptize{or, immerse} you in water for repentance, but he who comes after me is mightier than I, whose shoes I am not worthy to carry.  He will baptize you in the Holy Spirit.{TR and NU add "and with fire"} ^11

His winnowing fork is in his hand, and he will thoroughly cleanse his threshing floor.  He will gather his wheat into the barn, but the chaff he will burn up with unquenchable fire." ^12

Then [[people/YHVH|Jesus]] came from Galilee to the Jordan to [[people/John|John]], to be baptized by him. ^13

But [[people/John|John]] would have hindered him, saying, "I need to be baptized by you, and you come to me?" ^14

But [[people/YHVH|Jesus]], answering, said to him, "Allow it now, for this is the fitting way for us to fulfill all righteousness." Then he allowed him. ^15

[[people/YHVH|Jesus]], when he was baptized, went up directly from the water: and behold, the heavens were opened to him.  He saw the Spirit of God descending as a dove, and coming on him. ^16

Behold, a voice out of the heavens said, "This is my beloved Son, with whom I am well pleased." ^17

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