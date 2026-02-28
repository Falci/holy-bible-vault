---
type: chapter
book: Micah 
book_id: 33 
chapter: 6
verses: 16
---
# Micah 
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
Listen now to what Yahweh says:  "Arise, plead your case before the mountains, and let the hills hear what you have to say. ^1

Hear, you mountains, Yahweh's controversy, and you enduring foundations of the earth; for Yahweh has a controversy with his people, and he will contend with Israel. ^2

My people, what have I done to you?  How have I burdened you? Answer me! ^3

For I brought you up out of the land of Egypt, and redeemed you out of the house of bondage.  I sent before you [[people/Moses|Moses]], [[people/Aaron|Aaron]], and [[people/Miriam|Miriam]]. ^4

My people, remember now what [[people/Balak|Balak]] king of Moab devised, and what [[people/Balaam|Balaam]] the son of [[people/Beor_2|Beor]] answered him from Shittim to Gilgal, that you may know the righteous acts of Yahweh." ^5

How shall I come before Yahweh, and bow myself before the exalted [[people/YHVH|God]]?  Shall I come before him with burnt offerings, with calves a year old? ^6

Will Yahweh be pleased with thousands of rams?  With tens of thousands of rivers of oil?  Shall I give my firstborn for my disobedience? The fruit of my body for the sin of my soul? ^7

He has shown you, O man, what is good.  What does Yahweh require of you, but to act justly, to love mercy, and to walk humbly with your [[people/YHVH|God]]? ^8

Yahweh's voice calls to the city, and wisdom sees your name: "Listen to the rod, and he who appointed it. ^9

Are there yet treasures of wickedness in the house of the wicked, and a short ephah{An ephah is a measure of volume, and a short ephah is made smaller than a full ephah for the purpose of cheating customers.} that is accursed? ^10

Shall I be pure with dishonest scales, and with a bag of deceitful weights? ^11

Her rich men are full of violence, her inhabitants speak lies, and their tongue is deceitful in their speech. ^12

Therefore I also have struck you with a grievous wound. I have made you desolate because of your sins. ^13

You shall eat, but not be satisfied.  Your humiliation will be in your midst.  You will store up, but not save; and that which you save I will give up to the sword. ^14

You will sow, but won't reap.  You will tread the olives, but won't anoint yourself with oil; and crush grapes, but won't drink the wine. ^15

For the statutes of [[people/Omri|Omri]] are kept, and all the works of the house of [[people/Ahab|Ahab]].  You walk in their counsels, that I may make you a ruin, and her inhabitants a hissing; And you will bear the reproach of my people." ^16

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