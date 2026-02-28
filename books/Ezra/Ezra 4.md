---
type: chapter
book: Ezra 
book_id: 15 
chapter: 4
verses: 24
---
# Ezra 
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
Now when the adversaries of Judah and Benjamin heard that the children of the captivity were building a temple to Yahweh, the God of Israel; ^1

then they drew near to [[people/Zerubbabel_2|Zerubbabel]], and to the heads of fathers' [houses], and said to them, Let us build with you; for we seek your [[people/YHVH|God]], as you do; and we sacrifice to him since the days of Esar Haddon king of Assyria, who brought us up here. ^2

But [[people/Zerubbabel_2|Zerubbabel]], and [[people/Jeshua_3|Jeshua]], and the rest of the heads of fathers' [houses] of Israel, said to them, You have nothing to do with us in building a house to our [[people/YHVH|God]]; but we ourselves together will build to Yahweh, the God of Israel, as king Cyrus the king of Persia has commanded us. ^3

Then the people of the land weakened the hands of the people of Judah, and troubled them in building, ^4

and hired counselors against them, to frustrate their purpose, all the days of [[people/Cyrus|Cyrus]] king of Persia, even until the reign of [[people/Darius|Darius]] king of Persia. ^5

In the reign of [[people/Ahasuerus|Ahasuerus]], in the beginning of his reign, wrote they an accusation against the inhabitants of Judah and Jerusalem. ^6

In the days of [[people/Artaxerxes|Artaxerxes]] wrote [[people/Bishlam|Bishlam]], [[people/Mithredath_2|Mithredath]], [[people/Tabeel|Tabeel]], and the rest of his companions, to Artaxerxes king of Persia; and the writing of the letter was written in the Syrian [character], and set forth in the Syrian [language]. ^7

[[people/Rehum_2|Rehum]] the chancellor and [[people/Shimshai|Shimshai]] the scribe wrote a letter against Jerusalem to Artaxerxes the king in this sort: ^8

then [wrote] [[people/Rehum_2|Rehum]] the chancellor, and [[people/Shimshai|Shimshai]] the scribe, and the rest of their companions, the Dinaites, and the Apharsathchites, the Tarpelites, the Apharsites, the Archevites, the Babylonians, the Shushanchites, the Dehaites, the Elamites, ^9

and the rest of the nations whom the great and noble [[people/Osnappar|Osnappar]] brought over, and set in the city of Samaria, and in the rest [of the country] beyond the River, and so forth. ^10

This is the copy of the letter that they sent to Artaxerxes the king: Your servants the men beyond the River, and so forth. ^11

Be it known to the king, that the Jews who came up from you are come to us to Jerusalem; they are building the rebellious and the bad city, and have finished the walls, and repaired the foundations. ^12

Be it known now to the king that if this city is built, and the walls finished, they will not pay tribute, custom, or toll, and in the end it will be hurtful to the kings. ^13

Now because we eat the salt of the palace, and it is not appropriate for us to see the king's dishonor, therefore have we sent and informed the king; ^14

that search may be made in the book of the records of your fathers: so shall you find in the book of the records, and know that this city is a rebellious city, and hurtful to kings and provinces, and that they have moved sedition within the same of old time; for which cause was this city laid waste. ^15

We inform the king that, if this city be built, and the walls finished, by this means you shall have no portion beyond the River. ^16

[Then] sent the king an answer to [[people/Rehum_2|Rehum]] the chancellor, and to [[people/Shimshai|Shimshai]] the scribe, and to the rest of their companions who dwell in Samaria, and in the rest [of the country] beyond the River:  Peace, and so forth. ^17

The letter which you sent to us has been plainly read before me. ^18

I decreed, and search has been made, and it is found that this city of old time has made insurrection against kings, and that rebellion and sedition have been made therein. ^19

There have been mighty kings also over Jerusalem, who have ruled over all [the country] beyond the River; and tribute, custom, and toll, was paid to them. ^20

Make you now a decree to cause these men to cease, and that this city not be built, until a decree shall be made by me. ^21

Take heed that you not be slack herein:  why should damage grow to the hurt of the kings? ^22

Then when the copy of king Artaxerxes' letter was read before [[people/Rehum_2|Rehum]], and [[people/Shimshai|Shimshai]] the scribe, and their companions, they went in haste to Jerusalem to the Jews, and made them to cease by force and power. ^23

Then ceased the work of the house of [[people/YHVH|God]] which is at Jerusalem; and it ceased until the second year of the reign of [[people/Darius|Darius]] king of Persia. ^24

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