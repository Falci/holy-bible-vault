---
type: chapter
book: Numbers 
book_id: 4 
chapter: 9
verses: 23
---
# Numbers 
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
## Chapter 9
Yahweh spoke to [[people/Moses|Moses]] in the wilderness of Sinai, in the first month of the second year after they had come out of the land of Egypt, saying, ^1

"Moreover let the children of [[people/Jacob|Israel]] keep the Passover in its appointed season. ^2

On the fourteenth day of this month, at evening, you shall keep it in its appointed season--according to all its statutes, and according to all its ordinances, you shall keep it." ^3

[[people/Moses|Moses]] spoke to the children of [[people/Jacob|Israel]], that they should keep the Passover. ^4

They kept the Passover in the first month, on the fourteenth day of the month, at evening, in the wilderness of Sinai. According to all that Yahweh commanded [[people/Moses|Moses]], so the children of [[people/Jacob|Israel]] did. ^5

There were certain men, who were unclean because of the dead body of a man, so that they could not keep the Passover on that day, and they came before [[people/Moses|Moses]] and before [[people/Aaron|Aaron]] on that day. ^6

Those men said to him, "We are unclean because of the dead body of a man.  Why are we kept back, that we may not offer the offering of Yahweh in its appointed season among the children of [[people/Jacob|Israel]]?" ^7

[[people/Moses|Moses]] answered them, "Wait, that I may hear what Yahweh will command concerning you." ^8

Yahweh spoke to [[people/Moses|Moses]], saying, ^9

"Say to the children of [[people/Jacob|Israel]], 'If any man of you or of your generations is unclean by reason of a dead body, or is on a journey far away, he shall still keep the Passover to Yahweh. ^10

In the second month, on the fourteenth day at evening they shall keep it; they shall eat it with unleavened bread and bitter herbs. ^11

They shall leave none of it until the morning, nor break a bone of it.  According to all the statute of the Passover they shall keep it. ^12

But the man who is clean, and is not on a journey, and fails to keep the Passover, that soul shall be cut off from his people. Because he didn't offer the offering of Yahweh in its appointed season, that man shall bear his sin. ^13

If a foreigner lives among you, and desires to keep the Passover to Yahweh; according to the statute of the Passover, and according to its ordinance, so shall he do. You shall have one statute, both for the foreigner, and for him who is born in the land.'" ^14

On the day that the tabernacle was raised up, the cloud covered the tabernacle, even the Tent of the Testimony: and at evening it was over the tabernacle as it were the appearance of fire, until morning. ^15

So it was continually.  The cloud covered it, and the appearance of fire by night. ^16

Whenever the cloud was taken up from over the Tent, then after that the children of [[people/Jacob|Israel]] traveled; and in the place where the cloud remained, there the children of Israel encamped. ^17

At the commandment of Yahweh, the children of [[people/Jacob|Israel]] traveled, and at the commandment of Yahweh they encamped.  As long as the cloud remained on the tabernacle they remained encamped. ^18

When the cloud stayed on the tabernacle many days, then the children of [[people/Jacob|Israel]] kept the charge of Yahweh, and didn't travel. ^19

Sometimes the cloud was a few days on the tabernacle; then according to the commandment of Yahweh they remained encamped, and according to the commandment of Yahweh they traveled. ^20

Sometimes the cloud was from evening until morning; and when the cloud was taken up in the morning, they traveled: or by day and by night, when the cloud was taken up, they traveled. ^21

Whether it was two days, or a month, or a year that the cloud stayed on the tabernacle, remaining on it, the children of [[people/Jacob|Israel]] remained encamped, and didn't travel; but when it was taken up, they traveled. ^22

At the commandment of Yahweh they encamped, and at the commandment of Yahweh they traveled.  They kept the charge of Yahweh, at the commandment of Yahweh by [[people/Moses|Moses]]. ^23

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