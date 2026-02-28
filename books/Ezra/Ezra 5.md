---
type: chapter
book: Ezra 
book_id: 15 
chapter: 5
verses: 17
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
## Chapter 5
Now the prophets, [[people/Haggai|Haggai]] the prophet, and [[people/Zechariah_13|Zechariah]] the son of [[people/Iddo_5|Iddo]], prophesied to the Jews who were in Judah and Jerusalem; in the name of the [[people/YHVH|God of Israel]] [prophesied they] to them. ^1

Then rose up [[people/Zerubbabel_2|Zerubbabel]] the son of [[people/Shealtiel_2|Shealtiel]], and [[people/Jeshua_3|Jeshua]] the son of [[people/Jozadak|Jozadak]], and began to build the house of [[people/YHVH|God]] which is at Jerusalem; and with them were the prophets of God, helping them. ^2

At the same time came to them [[people/Tattenai|Tattenai]], the governor beyond the River, and Shetharbozenai, and their companions, and said thus to them, Who gave you a decree to build this house, and to finish this wall? ^3

Then we told them after this manner, what the names of the men were who were making this building. ^4

But the eye of their [[people/YHVH|God]] was on the elders of the Jews, and they did not make them cease, until the matter should come to [[people/Darius|Darius]], and then answer should be returned by letter concerning it. ^5

The copy of the letter that [[people/Tattenai|Tattenai]], the governor beyond the River, and Shetharbozenai, and his companions the Apharsachites, who were beyond the River, sent to [[people/Darius|Darius]] the king; ^6

they sent a letter to him, in which was written thus: To [[people/Darius|Darius]] the king, all peace. ^7

Be it known to the king, that we went into the province of Judah, to the house of the great [[people/YHVH|God]], which is built with great stones, and timber is laid in the walls; and this work goes on with diligence and prospers in their hands. ^8

Then asked we those elders, and said to them thus, Who gave you a decree to build this house, and to finish this wall? ^9

We asked them their names also, to inform you that we might write the names of the men who were at the head of them. ^10

Thus they returned us answer, saying, We are the servants of the [[people/YHVH|God of heaven and earth]], and are building the house that was built these many years ago, which a great king of Israel built and finished. ^11

But after that our fathers had provoked the [[people/YHVH|God of heaven]] to wrath, he gave them into the hand of [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon, the Chaldean, who destroyed this house, and carried the people away into Babylon. ^12

But in the first year of [[people/Cyrus|Cyrus]] king of Babylon, Cyrus the king made a decree to build this house of [[people/YHVH|God]]. ^13

The gold and silver vessels also of the house of [[people/YHVH|God]], which [[people/Nebuchadnezzar|Nebuchadnezzar]] took out of the temple that was in Jerusalem, and brought into the temple of Babylon, those did Cyrus the king take out of the temple of Babylon, and they were delivered to one whose name was [[people/Sheshbazzar|Sheshbazzar]], whom he had made governor; ^14

and he said to him, Take these vessels, go, put them in the temple that is in Jerusalem, and let the house of [[people/YHVH|God]] be built in its place. ^15

Then came the same [[people/Sheshbazzar|Sheshbazzar]], and laid the foundations of the house of [[people/YHVH|God]] which is in Jerusalem:  and since that time even until now has it been in building, and yet it is not completed. ^16

Now therefore, if it seem good to the king, let there be search made in the king's treasure house, which is there at Babylon, whether it be so, that a decree was made of Cyrus the king to build this house of [[people/YHVH|God]] at Jerusalem; and let the king send his pleasure to us concerning this matter. ^17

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