---
type: chapter
book: Ezekiel 
book_id: 26 
chapter: 14
verses: 23
---
# Ezekiel 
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
## Chapter 14
Then came certain of the elders of Israel to me, and sat before me. ^1

The word of Yahweh came to me, saying, ^2

[[people/Ezekiel|Son of man]], these men have taken their idols into their heart, and put the stumbling block of their iniquity before their face: should I be inquired of at all by them? ^3

Therefore speak to them, and tell them, Thus says the Lord Yahweh:  Every man of the house of [[people/Jacob|Israel]] who takes his idols into his heart, and puts the stumbling block of his iniquity before his face, and comes to the prophet; I Yahweh will answer him therein according to the multitude of his idols; ^4

that I may take the house of Israel in their own heart, because they are all estranged from me through their idols. ^5

Therefore tell the house of [[people/Jacob|Israel]], Thus says the Lord Yahweh:  Return you, and turn yourselves from your idols; and turn away your faces from all your abominations. ^6

For everyone of the house of [[people/Jacob|Israel]], or of the strangers who sojourn in Israel, who separates himself from me, and takes his idols into his heart, and puts the stumbling block of his iniquity before his face, and comes to the prophet to inquire for himself of me; I Yahweh will answer him by myself: ^7

and I will set my face against that man, and will make him an astonishment, for a sign and a proverb, and I will cut him off from the midst of my people; and you shall know that I am Yahweh. ^8

If the prophet be deceived and speak a word, I, Yahweh, have deceived that prophet, and I will stretch out my hand on him, and will destroy him from the midst of my people Israel. ^9

They shall bear their iniquity:  the iniquity of the prophet shall be even as the iniquity of him who seeks [to him]; ^10

that the house of [[people/Jacob|Israel]] may go no more astray from me, neither defile themselves any more with all their transgressions; but that they may be my people, and I may be their [[people/YHVH|God]], says the Lord Yahweh. ^11

The word of Yahweh came to me, saying, ^12

[[people/Ezekiel|Son of man]], when a land sins against me by committing a trespass, and I stretch out my hand on it, and break the staff of the bread of it, and send famine on it, and cut off from it man and animal; ^13

though these three men, [[people/Noah|Noah]], [[people/Daniel_2|Daniel]], and [[people/Job|Job]], were in it, they should deliver but their own souls by their righteousness, says the Lord Yahweh. ^14

If I cause evil animals to pass through the land, and they ravage it, and it be made desolate, so that no man may pass through because of the animals; ^15

though these three men were in it, as I live, says the Lord Yahweh, they should deliver neither sons nor daughters; they only should be delivered, but the land should be desolate. ^16

Or if I bring a sword on that land, and say, Sword, go through the land; so that I cut off from it man and animal; ^17

though these three men were in it, as I live, says the Lord Yahweh, they should deliver neither sons nor daughters, but they only should be delivered themselves. ^18

Or if I send a pestilence into that land, and pour out my wrath on it in blood, to cut off from it man and animal; ^19

though [[people/Noah|Noah]], [[people/Daniel_2|Daniel]], and [[people/Job|Job]], were in it, as I live, says the Lord Yahweh, they should deliver neither son nor daughter; they should but deliver their own souls by their righteousness. ^20

For thus says the Lord Yahweh:  How much more when I send my four sore judgments on Jerusalem, the sword, and the famine, and the evil animals, and the pestilence, to cut off from it man and animal! ^21

Yet, behold, therein shall be left a remnant that shall be carried forth, both sons and daughters:  behold, they shall come forth to you, and you shall see their way and their doings; and you shall be comforted concerning the evil that I have brought on Jerusalem, even concerning all that I have brought on it. ^22

They shall comfort you, when you see their way and their doings; and you shall know that I have not done without cause all that I have done in it, says the Lord Yahweh. ^23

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