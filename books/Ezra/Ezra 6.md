---
type: chapter
book: Ezra 
book_id: 15 
chapter: 6
verses: 22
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
## Chapter 6
Then Darius the king made a decree, and search was made in the house of the archives, where the treasures were laid up in Babylon. ^1

There was found at Achmetha, in the palace that is in the province of Media, a scroll, and therein was thus written for a record: ^2

In the first year of [[people/Cyrus|Cyrus]] the king, Cyrus the king made a decree: Concerning the house of [[people/YHVH|God]] at Jerusalem, let the house be built, the place where they offer sacrifices, and let the foundations of it be strongly laid; the height of it sixty cubits, and the breadth of it sixty cubits; ^3

with three courses of great stones, and a course of new timber: and let the expenses be given out of the king's house. ^4

Also let the gold and silver vessels of the house of [[people/YHVH|God]], which [[people/Nebuchadnezzar|Nebuchadnezzar]] took forth out of the temple which is at Jerusalem, and brought to Babylon, be restored, and brought again to the temple which is at Jerusalem, everyone to its place; and you shall put them in the house of God. ^5

Now therefore, [[people/Tattenai|Tattenai]], governor beyond the River, Shetharbozenai, and your companions the Apharsachites, who are beyond the River, be you far from there: ^6

let the work of this house of [[people/YHVH|God]] alone; let the governor of the Jews and the elders of the Jews build this house of God in its place. ^7

Moreover I make a decree what you shall do to these elders of the Jews for the building of this house of [[people/YHVH|God]]: that of the king's goods, even of the tribute beyond the River, expenses be given with all diligence to these men, that they be not hindered. ^8

That which they have need of, both young bulls, and rams, and lambs, for burnt offerings to the [[people/YHVH|God of heaven]]; [also] wheat, salt, wine, and oil, according to the word of the priests who are at Jerusalem, let it be given them day by day without fail; ^9

that they may offer sacrifices of sweet savor to the [[people/YHVH|God of heaven]], and pray for the life of the king, and of his sons. ^10

Also I have made a decree, that whoever shall alter this word, let a beam be pulled out from his house, and let him be lifted up and fastened thereon; and let his house be made a dunghill for this: ^11

and the [[people/YHVH|God]] who has caused his name to dwell there overthrow all kings and peoples who shall put forth their hand to alter [the same], to destroy this house of God which is at Jerusalem. I [[people/Darius|Darius]] have made a decree; let it be done with all diligence. ^12

Then [[people/Tattenai|Tattenai]], the governor beyond the River, Shetharbozenai, and their companions, because that Darius the king had sent, did accordingly with all diligence. ^13

The elders of the Jews built and prospered, through the prophesying of [[people/Haggai|Haggai]] the prophet and [[people/Zechariah_13|Zechariah]] the son of [[people/Iddo_5|Iddo]]. They built and finished it, according to the commandment of the [[people/YHVH|God of Israel]], and according to the decree of [[people/Cyrus|Cyrus]], and [[people/Darius|Darius]], and [[people/Artaxerxes|Artaxerxes]] king of Persia. ^14

This house was finished on the third day of the month Adar, which was in the sixth year of the reign of Darius the king. ^15

The children of [[people/Jacob|Israel]], the priests, and the Levites, and the rest of the children of the captivity, kept the dedication of this house of [[people/YHVH|God]] with joy. ^16

They offered at the dedication of this house of [[people/YHVH|God]] one hundred bulls, two hundred rams, four hundred lambs; and for a sin offering for all [[people/Jacob|Israel]], twelve male goats, according to the number of the tribes of Israel. ^17

They set the priests in their divisions, and the Levites in their courses, for the service of [[people/YHVH|God]], which is at Jerusalem; as it is written in the book of [[people/Moses|Moses]]. ^18

The children of the captivity kept the Passover on the fourteenth [day] of the first month. ^19

For the priests and the Levites had purified themselves together; all of them were pure:  and they killed the Passover for all the children of the captivity, and for their brothers the priests, and for themselves. ^20

The children of [[people/Jacob|Israel]] who had come again out of the captivity, and all such as had separated themselves to them from the filthiness of the nations of the land, to seek Yahweh, the God of Israel, ate, ^21

and kept the feast of unleavened bread seven days with joy: for Yahweh had made them joyful, and had turned the heart of the king of Assyria to them, to strengthen their hands in the work of the house of [[people/YHVH|God]], the [[people/YHVH|God of Israel]]. ^22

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