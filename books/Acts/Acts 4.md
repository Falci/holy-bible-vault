---
type: chapter
book: Acts 
book_id: 44 
chapter: 4
verses: 37
---
# Acts 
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
As they spoke to the people, the priests and the captain of the temple and the Sadducees came to them, ^1

being upset because they taught the people and proclaimed in [[people/YHVH|Jesus]] the resurrection from the dead. ^2

They laid hands on them, and put them in custody until the next day, for it was now evening. ^3

But many of those who heard the word believed, and the number of the men came to be about five thousand. ^4

It happened in the morning, that their rulers, elders, and scribes were gathered together in Jerusalem. ^5

[[people/Annas|Annas]] the high priest was there, with [[people/Caiaphas|Caiaphas]], [[people/John_4|John]], [[people/Alexander_2|Alexander]], and as many as were relatives of the high priest. ^6

When they had stood them in the middle of them, they inquired, "By what power, or in what name, have you done this?" ^7

Then [[people/Simon|Peter]], filled with the Holy Spirit, said to them, "You rulers of the people, and elders of Israel, ^8

if we are examined today concerning a good deed done to a crippled man, by what means this man has been healed, ^9

be it known to you all, and to all the people of Israel, that in the name of [[people/YHVH|Jesus Christ]] of Nazareth, whom you crucified, whom [[people/YHVH|God]] raised from the dead, in him does this man stand here before you whole. ^10

He is 'the stone which was regarded as worthless by you, the builders, which has become the head of the corner.'{Psalm 118:22} ^11

There is salvation in none other, for neither is there any other name under heaven, that is given among men, by which we must be saved!" ^12

Now when they saw the boldness of [[people/Simon|Peter]] and [[people/John_2|John]], and had perceived that they were unlearned and ignorant men, they marveled. They recognized that they had been with [[people/YHVH|Jesus]]. ^13

Seeing the man who was healed standing with them, they could say nothing against it. ^14

But when they had commanded them to go aside out of the council, they conferred among themselves, ^15

saying, "What shall we do to these men?  Because indeed a notable miracle has been done through them, as can be plainly seen by all who dwell in Jerusalem, and we can't deny it. ^16

But so that this spreads no further among the people, let's threaten them, that from now on they don't speak to anyone in this name." ^17

They called them, and charged them not to speak at all nor teach in the name of [[people/YHVH|Jesus]]. ^18

But [[people/Simon|Peter]] and [[people/John_2|John]] answered them, "Whether it is right in the sight of [[people/YHVH|God]] to listen to you rather than to God, judge for yourselves, ^19

for we can't help telling the things which we saw and heard." ^20

When they had further threatened them, they let them go, finding no way to punish them, because of the people; for everyone glorified [[people/YHVH|God]] for that which was done. ^21

For the man on whom this miracle of healing was performed was more than forty years old. ^22

Being let go, they came to their own company, and reported all that the chief priests and the elders had said to them. ^23

When they heard it, they lifted up their voice to [[people/YHVH|God]] with one accord, and said, "O Lord, you are God, who made the heaven, the earth, the sea, and all that is in them; ^24

who by the mouth of your servant, David, said, 'Why do the nations rage, and the peoples plot a vain thing? ^25

The kings of the earth take a stand, and the rulers take council together, against the Lord, and against his [[people/YHVH|Christ]]{Christ (Greek) and Messiah (Hebrew) both mean Anointed One.}.'{Psalm 2:1-2} ^26

"For truly, in this city against your holy servant, [[people/YHVH|Jesus]], whom you anointed, both [[people/Herod_2|Herod]] and [[people/Pilate|Pontius Pilate]], with the Gentiles and the people of Israel, were gathered together ^27

to do whatever your hand and your council foreordained to happen. ^28

Now, [[people/YHVH|Lord]], look at their threats, and grant to your servants to speak your word with all boldness, ^29

while you stretch out your hand to heal; and that signs and wonders may be done through the name of your holy Servant Jesus." ^30

When they had prayed, the place was shaken where they were gathered together.  They were all filled with the Holy Spirit, and they spoke the word of [[people/YHVH|God]] with boldness. ^31

The multitude of those who believed were of one heart and soul. Not one of them claimed that anything of the things which he possessed was his own, but they had all things in common. ^32

With great power, the apostles gave their testimony of the resurrection of the [[people/YHVH|Lord Jesus]].  Great grace was on them all. ^33

For neither was there among them any who lacked, for as many as were owners of lands or houses sold them, and brought the proceeds of the things that were sold, ^34

and laid them at the apostles' feet, and distribution was made to each, according as anyone had need. ^35

Joses, who by the apostles was surnamed [[people/Joseph_12|Barnabas]] (which is, being interpreted, Son of Encouragement), a Levite, a man of Cyprus by race, ^36

having a field, sold it, and brought the money and laid it at the apostles' feet. ^37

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