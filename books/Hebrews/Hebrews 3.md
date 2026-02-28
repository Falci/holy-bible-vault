---
type: chapter
book: Hebrews 
book_id: 58 
chapter: 3
verses: 19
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
## Chapter 3
Therefore, holy brothers, partakers of a heavenly calling, consider [[people/YHVH|the Apostle]] and [[people/YHVH|High Priest]] of our confession, [[people/YHVH|Jesus]]; ^1

who was faithful to him who appointed him, as also was [[people/Moses|Moses]] in all his house. ^2

For he has been counted worthy of more glory than [[people/Moses|Moses]], inasmuch as he who built the house has more honor than the house. ^3

For every house is built by someone; but he who built all things is [[people/YHVH|God]]. ^4

[[people/Moses|Moses]] indeed was faithful in all his house as a servant, for a testimony of those things which were afterward to be spoken, ^5

but [[people/YHVH|Christ]] is faithful as a [[people/YHVH|Son]] over his house; whose house we are, if we hold fast our confidence and the glorying of our hope firm to the end. ^6

Therefore, even as the Holy Spirit says, "Today if you will hear his voice, ^7

don't harden your hearts, as in the provocation, like as in the day of the trial in the wilderness, ^8

where your fathers tested me by proving me, and saw my works for forty years. ^9

Therefore I was displeased with that generation, and said, 'They always err in their heart, but they didn't know my ways;' ^10

as I swore in my wrath, 'They will not enter into my rest.'"{Psalm 95:7-11} ^11

Beware, brothers, lest perhaps there be in any one of you an evil heart of unbelief, in falling away from the living God; ^12

but exhort one another day by day, so long as it is called "today;" lest any one of you be hardened by the deceitfulness of sin. ^13

For we have become partakers of [[people/YHVH|Christ]], if we hold fast the beginning of our confidence firm to the end: ^14

while it is said, "Today if you will hear his voice, don't harden your hearts, as in the rebellion."{Psalm 95:7-8} ^15

For who, when they heard, rebelled?  No, didn't all those who came out of Egypt by [[people/Moses|Moses]]? ^16

With whom was he displeased forty years?  Wasn't it with those who sinned, whose bodies fell in the wilderness? ^17

To whom did he swear that they wouldn't enter into his rest, but to those who were disobedient? ^18

We see that they were not able to enter in because of unbelief. ^19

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