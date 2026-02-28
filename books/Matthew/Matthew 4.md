---
type: chapter
book: Matthew 
book_id: 40 
chapter: 4
verses: 25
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
## Chapter 4
Then [[people/YHVH|Jesus]] was led up by the Spirit into the wilderness to be tempted by [[people/Satan|the devil]]. ^1

When he had fasted forty days and forty nights, he was hungry afterward. ^2

The tempter came and said to him, "If you are the [[people/YHVH|Son of God]], command that these stones become bread." ^3

But he answered, "It is written, 'Man shall not live by bread alone, but by every word that proceeds out of the mouth of [[people/YHVH|God]].'"{Deuteronomy 8:3} ^4

Then [[people/Satan|the devil]] took him into the holy city.  He set him on the pinnacle of the temple, ^5

and said to him, "If you are the [[people/YHVH|Son of God]], throw yourself down, for it is written, 'He will give his angels charge concerning you.' and, 'On their hands they will bear you up, so that you don't dash your foot against a stone.'"{Psalm 91:11-12} ^6

[[people/YHVH|Jesus]] said to him, "Again, it is written, 'You shall not test the Lord, your God.'"{Deuteronomy 6:16} ^7

Again, [[people/Satan|the devil]] took him to an exceedingly high mountain, and showed him all the kingdoms of the world, and their glory. ^8

He said to him, "I will give you all of these things, if you will fall down and worship me." ^9

Then [[people/YHVH|Jesus]] said to him, "Get behind me,{TR and NU read "Go away" instead of "Get behind me"} [[people/Satan|Satan]]!  For it is written, 'You shall worship the Lord your God, and him only shall you serve.'"{Deuteronomy 6:13} ^10

Then [[people/Satan|the devil]] left him, and behold, angels came and served him. ^11

Now when [[people/YHVH|Jesus]] heard that [[people/John|John]] was delivered up, he withdrew into Galilee. ^12

Leaving Nazareth, he came and lived in Capernaum, which is by the sea, in the region of Zebulun and Naphtali, ^13

that it might be fulfilled which was spoken through Isaiah the prophet, saying, ^14

"The land of Zebulun and the land of Naphtali, toward the sea, beyond the Jordan, Galilee of the Gentiles, ^15

the people who sat in darkness saw a great light, to those who sat in the region and shadow of death, to them light has dawned."{Isaiah 9:1-2} ^16

From that time, [[people/YHVH|Jesus]] began to preach, and to say, "Repent!  For the Kingdom of Heaven is at hand." ^17

Walking by the sea of Galilee, he{TR reads "[[people/YHVH|Jesus]]" instead of "he"} saw two brothers:  [[people/Simon|Simon]], who is called [[people/Simon|Peter]], and [[people/Andrew|Andrew]], his brother, casting a net into the sea; for they were fishermen. ^18

He said to them, "Come after me, and I will make you fishers for men." ^19

They immediately left their nets and followed him. ^20

Going on from there, he saw two other brothers, [[people/James|James]] the son of [[people/Zebedee|Zebedee]], and [[people/John_2|John]] his brother, in the boat with Zebedee their father, mending their nets.  He called them. ^21

They immediately left the boat and their father, and followed him. ^22

[[people/YHVH|Jesus]] went about in all Galilee, teaching in their synagogues, preaching the Good News of the Kingdom, and healing every disease and every sickness among the people. ^23

The report about him went out into all Syria.  They brought to him all who were sick, afflicted with various diseases and torments, possessed with demons, epileptics, and paralytics; and he healed them. ^24

Great multitudes from Galilee, Decapolis, Jerusalem, Judea and from beyond the Jordan followed him. ^25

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