---
type: chapter
book: Hebrews 
book_id: 58 
chapter: 7
verses: 28
---
# Hebrews 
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
## Chapter 7
For this [[people/Melchizedek|Melchizedek]], king of Salem, [[people/Melchizedek|priest of God Most High]], who met [[people/Abram|Abraham]] returning from the slaughter of the kings and blessed him, ^1

to whom also [[people/Abram|Abraham]] divided a tenth part of all (being first, by interpretation, king of righteousness, and then also king of Salem, which is king of peace; ^2

without father, without mother, without genealogy, having neither beginning of days nor end of life, but made like the [[people/YHVH|Son of God]]), remains a priest continually. ^3

Now consider how great this man was, to whom even [[people/Abram|Abraham]], the patriarch, gave a tenth out of the best spoils. ^4

They indeed of the sons of [[people/Levi|Levi]] who receive the priest's office have a commandment to take tithes of the people according to the law, that is, of their brothers, though these have come out of the body of [[people/Abram|Abraham]], ^5

but he whose genealogy is not counted from them has accepted tithes from [[people/Abram|Abraham]], and has blessed him who has the promises. ^6

But without any dispute the lesser is blessed by the greater. ^7

Here people who die receive tithes, but there one receives tithes of whom it is testified that he lives. ^8

We can say that through [[people/Abram|Abraham]] even [[people/Levi|Levi]], who receives tithes, has paid tithes, ^9

for he was yet in the body of his father when [[people/Melchizedek|Melchizedek]] met him. ^10

Now if there was perfection through the Levitical priesthood (for under it the people have received the law), what further need was there for another priest to arise after the order of [[people/Melchizedek|Melchizedek]], and not be called after the order of [[people/Aaron|Aaron]]? ^11

For the priesthood being changed, there is of necessity a change made also in the law. ^12

For he of whom these things are said belongs to another tribe, from which no one has officiated at the altar. ^13

For it is evident that our [[people/YHVH|Lord]] has sprung out of [[people/Judah|Judah]], about which tribe [[people/Moses|Moses]] spoke nothing concerning priesthood. ^14

This is yet more abundantly evident, if after the likeness of [[people/Melchizedek|Melchizedek]] there arises another priest, ^15

who has been made, not after the law of a fleshly commandment, but after the power of an endless life: ^16

for it is testified, "You are a priest forever, according to the order of [[people/Melchizedek|Melchizedek]]."{Psalm 110:4} ^17

For there is an annulling of a foregoing commandment because of its weakness and uselessness ^18

(for the law made nothing perfect), and a bringing in of a better hope, through which we draw near to [[people/YHVH|God]]. ^19

Inasmuch as he was not made priest without the taking of an oath ^20

(for they indeed have been made priests without an oath), but he with an oath by him that says of him, "The [[people/YHVH|Lord]] swore and will not change his mind, 'You are a priest forever, according to the order of Melchizedek.'"{Psalm 110:4} ^21

By so much, [[people/YHVH|Jesus]] has become the collateral of a better covenant. ^22

Many, indeed, have been made priests, because they are hindered from continuing by death. ^23

But he, because he lives forever, has his priesthood unchangeable. ^24

Therefore he is also able to save to the uttermost those who draw near to [[people/YHVH|God]] through him, seeing that he lives forever to make intercession for them. ^25

For such a high priest was fitting for us:  holy, guiltless, undefiled, separated from sinners, and made higher than the heavens; ^26

who doesn't need, like those high priests, to offer up sacrifices daily, first for his own sins, and then for the sins of the people. For he did this once for all, when he offered up himself. ^27

For the law appoints men as high priests who have weakness, but the word of the oath which came after the law appoints a [[people/YHVH|Son]] forever who has been perfected. ^28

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