---
type: chapter
book: Genesis 
book_id: 1 
chapter: 5
verses: 32
---
# Genesis 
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
## Chapter 5
This is the book of the generations of [[people/Adam|Adam]].  In the day that [[people/YHVH|God]] created man, he made him in God's likeness. ^1

He created them male and female, and blessed them, and called their name Adam,{"Adam" and "Man" are spelled with the exact same consonants in Hebrew, so this can be correctly translated either way.} in the day when they were created. ^2

[[people/Adam|Adam]] lived one hundred thirty years, and became the father of a son in his own likeness, after his image, and named him [[people/Seth|Seth]]. ^3

The days of [[people/Adam|Adam]] after he became the father of [[people/Seth|Seth]] were eight hundred years, and he became the father of sons and daughters. ^4

All the days that [[people/Adam|Adam]] lived were nine hundred thirty years, then he died. ^5

[[people/Seth|Seth]] lived one hundred five years, and became the father of [[people/Enosh|Enosh]]. ^6

[[people/Seth|Seth]] lived after he became the father of [[people/Enosh|Enosh]] eight hundred seven years, and became the father of sons and daughters. ^7

All the days of [[people/Seth|Seth]] were nine hundred twelve years, then he died. ^8

[[people/Enosh|Enosh]] lived ninety years, and became the father of [[people/Kenan|Kenan]]. ^9

[[people/Enosh|Enosh]] lived after he became the father of [[people/Kenan|Kenan]], eight hundred fifteen years, and became the father of sons and daughters. ^10

All the days of [[people/Enosh|Enosh]] were nine hundred five years, then he died. ^11

[[people/Kenan|Kenan]] lived seventy years, and became the father of [[people/Mahalalel|Mahalalel]]. ^12

[[people/Kenan|Kenan]] lived after he became the father of [[people/Mahalalel|Mahalalel]] eight hundred forty years, and became the father of sons and daughters ^13

and all the days of [[people/Kenan|Kenan]] were nine hundred ten years, then he died. ^14

[[people/Mahalalel|Mahalalel]] lived sixty-five years, and became the father of [[people/Jared|Jared]]. ^15

[[people/Mahalalel|Mahalalel]] lived after he became the father of [[people/Jared|Jared]] eight hundred thirty years, and became the father of sons and daughters. ^16

All the days of [[people/Mahalalel|Mahalalel]] were eight hundred ninety-five years, then he died. ^17

[[people/Jared|Jared]] lived one hundred sixty-two years, and became the father of [[people/Enoch_2|Enoch]]. ^18

[[people/Jared|Jared]] lived after he became the father of [[people/Enoch_2|Enoch]] eight hundred years, and became the father of sons and daughters. ^19

All the days of [[people/Jared|Jared]] were nine hundred sixty-two years, then he died. ^20

[[people/Enoch_2|Enoch]] lived sixty-five years, and became the father of [[people/Methuselah|Methuselah]]. ^21

[[people/Enoch_2|Enoch]] walked with God after he became the father of [[people/Methuselah|Methuselah]] three hundred years, and became the father of sons and daughters. ^22

All the days of [[people/Enoch_2|Enoch]] were three hundred sixty-five years. ^23

[[people/Enoch_2|Enoch]] walked with [[people/YHVH|God]], and he was not, for God took him. ^24

[[people/Methuselah|Methuselah]] lived one hundred eighty-seven years, and became the father of [[people/Lamech_2|Lamech]]. ^25

[[people/Methuselah|Methuselah]] lived after he became the father of [[people/Lamech_2|Lamech]] seven hundred eighty-two years, and became the father of sons and daughters. ^26

All the days of [[people/Methuselah|Methuselah]] were nine hundred sixty-nine years, then he died. ^27

[[people/Lamech_2|Lamech]] lived one hundred eighty-two years, and became the father of a son, ^28

and he named him [[people/Noah|Noah]], saying, "This same will comfort us in our work and in the toil of our hands, because of the ground which Yahweh has cursed." ^29

[[people/Lamech_2|Lamech]] lived after he became the father of [[people/Noah|Noah]] five hundred ninety-five years, and became the father of sons and daughters. ^30

All the days of [[people/Lamech_2|Lamech]] were seven hundred seventy-seven years, then he died. ^31

[[people/Noah|Noah]] was five hundred years old, and Noah became the father of [[people/Shem|Shem]], [[people/Ham|Ham]], and [[people/Japheth|Japheth]]. ^32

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