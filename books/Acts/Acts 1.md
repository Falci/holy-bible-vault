---
type: chapter
book: Acts 
book_id: 44 
chapter: 1
verses: 26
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
## Chapter 1
The first book I wrote, [[people/Theophilus|Theophilus]], concerned all that [[people/YHVH|Jesus]] began both to do and to teach, ^1

until the day in which he was received up, after he had given commandment through the Holy Spirit to the apostles whom he had chosen. ^2

To these he also showed himself alive after he suffered, by many proofs, appearing to them over a period of forty days, and speaking about [[people/YHVH|God]]'s Kingdom. ^3

Being assembled together with them, he charged them, "Don't depart from Jerusalem, but wait for the promise of the [[people/YHVH_2|Father]], which you heard from me. ^4

For [[people/John|John]] indeed baptized in water, but you will be baptized in the Holy Spirit not many days from now." ^5

Therefore, when they had come together, they asked him, "[[people/YHVH|Lord]], are you now restoring the kingdom to Israel?" ^6

He said to them, "It isn't for you to know times or seasons which the [[people/YHVH_2|Father]] has set within his own authority. ^7

But you will receive power when the Holy Spirit has come upon you. You will be witnesses to me in Jerusalem, in all Judea and Samaria, and to the uttermost parts of the earth." ^8

When he had said these things, as they were looking, he was taken up, and a cloud received him out of their sight. ^9

While they were looking steadfastly into the sky as he went, behold, two men stood by them in white clothing, ^10

who also said, "You men of Galilee, why do you stand looking into the sky?  This [[people/YHVH|Jesus]], who was received up from you into the sky will come back in the same way as you saw him going into the sky." ^11

Then they returned to Jerusalem from the mountain called Olivet, which is near Jerusalem, a Sabbath day's journey away. ^12

When they had come in, they went up into the upper room, where they were staying; that is [[people/Simon|Peter]], [[people/John_2|John]], [[people/James|James]], [[people/Andrew|Andrew]], [[people/Philip|Philip]], [[people/Thomas|Thomas]], [[people/Bartholomew|Bartholomew]], [[people/Matthew|Matthew]], [[people/James_2|James]] the son of [[people/Alphaeus|Alphaeus]], Simon the Zealot, and [[people/Thaddaeus|Judas]] the son of [[people/James_4|James]]. ^13

All these with one accord continued steadfastly in prayer and supplication, along with the women, and [[people/Mary|Mary]] the mother of [[people/YHVH|Jesus]], and with his brothers. ^14

In these days, [[people/Simon|Peter]] stood up in the midst of the disciples (and the number of names was about one hundred twenty), and said, ^15

"Brothers, it was necessary that this Scripture should be fulfilled, which the Holy Spirit spoke before by the mouth of [[people/David|David]] concerning [[people/Judas|Judas]], who was guide to those who took [[people/YHVH|Jesus]]. ^16

For he was numbered with us, and received his portion in this ministry. ^17

Now this man obtained a field with the reward for his wickedness, and falling headlong, his body burst open, and all his intestines gushed out. ^18

It became known to everyone who lived in Jerusalem that in their language that field was called 'Akeldama,' that is, 'The field of blood.' ^19

For it is written in the book of Psalms, 'Let his habitation be made desolate.  Let no one dwell therein;'{Psalm 69:25} and, 'Let another take his office.'{Psalm 109:8} ^20

"Of the men therefore who have accompanied us all the time that the [[people/YHVH|Lord Jesus]] went in and out among us, ^21

beginning from the baptism of [[people/John|John]], to the day that he was received up from us, of these one must become a witness with us of his resurrection." ^22

They put forward two, [[people/Joseph_11|Joseph]] called [[people/Joseph_11|Barsabbas]], who was surnamed [[people/Joseph_11|Justus]], and [[people/Matthias|Matthias]]. ^23

They prayed, and said, "You, [[people/YHVH|Lord]], who know the hearts of all men, show which one of these two you have chosen ^24

to take part in this ministry and apostleship from which [[people/Judas|Judas]] fell away, that he might go to his own place." ^25

They drew lots for them, and the lot fell on [[people/Matthias|Matthias]], and he was numbered with the eleven apostles. ^26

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