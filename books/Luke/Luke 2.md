---
type: chapter
book: Luke 
book_id: 42 
chapter: 2
verses: 52
---
# Luke 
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
Now it happened in those days, that a decree went out from [[people/Caesar Augustus|Caesar Augustus]] that all the world should be enrolled. ^1

This was the first enrollment made when [[people/Quirinius|Quirinius]] was governor of Syria. ^2

All went to enroll themselves, everyone to his own city. ^3

[[people/Joseph_6|Joseph]] also went up from Galilee, out of the city of Nazareth, into Judea, to the city of [[people/David|David]], which is called Bethlehem, because he was of the house and family of David; ^4

to enroll himself with [[people/Mary|Mary]], who was pledged to be married to him as wife, being pregnant. ^5

It happened, while they were there, that the day had come that she should give birth. ^6

She brought forth her firstborn son, and she wrapped him in bands of cloth, and laid him in a feeding trough, because there was no room for them in the inn. ^7

There were shepherds in the same country staying in the field, and keeping watch by night over their flock. ^8

Behold, an angel of the [[people/YHVH|Lord]] stood by them, and the glory of the Lord shone around them, and they were terrified. ^9

The angel said to them, "Don't be afraid, for behold, I bring you good news of great joy which will be to all the people. ^10

For there is born to you, this day, in the city of [[people/David|David]], a [[people/YHVH|Savior]], who is [[people/YHVH|Christ]] the [[people/YHVH|Lord]]. ^11

This is the sign to you:  you will find a baby wrapped in strips of cloth, lying in a feeding trough." ^12

Suddenly, there was with the angel a multitude of the heavenly army praising [[people/YHVH|God]], and saying, ^13

"Glory to [[people/YHVH|God]] in the highest, on earth peace, good will toward men." ^14

It happened, when the angels went away from them into the sky, that the shepherds said one to another, "Let's go to Bethlehem, now, and see this thing that has happened, which the [[people/YHVH|Lord]] has made known to us." ^15

They came with haste, and found both [[people/Mary|Mary]] and [[people/Joseph_6|Joseph]], and the baby was lying in the feeding trough. ^16

When they saw it, they publicized widely the saying which was spoken to them about this child. ^17

All who heard it wondered at the things which were spoken to them by the shepherds. ^18

But [[people/Mary|Mary]] kept all these sayings, pondering them in her heart. ^19

The shepherds returned, glorifying and praising [[people/YHVH|God]] for all the things that they had heard and seen, just as it was told them. ^20

When eight days were fulfilled for the circumcision of the child, his name was called [[people/YHVH|Jesus]], which was given by the angel before he was conceived in the womb. ^21

When the days of their purification according to the law of [[people/Moses|Moses]] were fulfilled, they brought him up to Jerusalem, to present him to the [[people/YHVH|Lord]] ^22

(as it is written in the law of the [[people/YHVH|Lord]], "Every male who opens the womb shall be called holy to the Lord"),{Exodus 13:2,12} ^23

and to offer a sacrifice according to that which is said in the law of the [[people/YHVH|Lord]], "A pair of turtledoves, or two young pigeons."{Leviticus 12:8} ^24

Behold, there was a man in Jerusalem whose name was [[people/Simeon_2|Simeon]]. This man was righteous and devout, looking for the consolation of Israel, and the Holy Spirit was on him. ^25

It had been revealed to him by the Holy Spirit that he should not see death before he had seen [[people/YHVH|the Lord's Christ]].{"Christ" (Greek) and "Messiah" (Hebrew) both mean "Anointed One"} ^26

He came in the Spirit into the temple.  When the parents brought in the child, [[people/YHVH|Jesus]], that they might do concerning him according to the custom of the law, ^27

then he received him into his arms, and blessed [[people/YHVH|God]], and said, ^28

"Now you are releasing your servant, Master, according to your word, in peace; ^29

for my eyes have seen your salvation, ^30

which you have prepared before the face of all peoples; ^31

a light for revelation to the nations, and the glory of your people Israel." ^32

Joseph and his mother were marveling at the things which were spoken concerning him, ^33

and [[people/Simeon_2|Simeon]] blessed them, and said to [[people/Mary|Mary]], his mother, "Behold, this child is set for the falling and the rising of many in Israel, and for a sign which is spoken against. ^34

Yes, a sword will pierce through your own soul, that the thoughts of many hearts may be revealed." ^35

There was one [[people/Anna|Anna]], a prophetess, the daughter of [[people/Phanuel|Phanuel]], of the tribe of Asher (she was of a great age, having lived with a husband seven years from her virginity, ^36

and she had been a widow for about eighty-four years), who didn't depart from the temple, worshipping with fastings and petitions night and day. ^37

Coming up at that very hour, she gave thanks to the Lord, and spoke of him to all those who were looking for redemption in Jerusalem. ^38

When they had accomplished all things that were according to the law of the [[people/YHVH|Lord]], they returned into Galilee, to their own city, Nazareth. ^39

The child was growing, and was becoming strong in spirit, being filled with wisdom, and the grace of [[people/YHVH|God]] was upon him. ^40

His parents went every year to Jerusalem at the feast of the Passover. ^41

When he was twelve years old, they went up to Jerusalem according to the custom of the feast, ^42

and when they had fulfilled the days, as they were returning, the boy [[people/YHVH|Jesus]] stayed behind in Jerusalem.  Joseph and his mother didn't know it, ^43

but supposing him to be in the company, they went a day's journey, and they looked for him among their relatives and acquaintances. ^44

When they didn't find him, they returned to Jerusalem, looking for him. ^45

It happened after three days they found him in the temple, sitting in the midst of the teachers, both listening to them, and asking them questions. ^46

All who heard him were amazed at his understanding and his answers. ^47

When they saw him, they were astonished, and his mother said to him, "Son, why have you treated us this way? Behold, your father and I were anxiously looking for you." ^48

He said to them, "Why were you looking for me?  Didn't you know that I must be in my [[people/YHVH_2|Father]]'s house?" ^49

They didn't understand the saying which he spoke to them. ^50

And he went down with them, and came to Nazareth. He was subject to them, and his mother kept all these sayings in her heart. ^51

And [[people/YHVH|Jesus]] increased in wisdom and stature, and in favor with [[people/YHVH|God]] and men. ^52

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