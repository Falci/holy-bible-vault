---
type: chapter
book: Judges 
book_id: 7 
chapter: 10
verses: 18
---
# Judges 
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
## Chapter 10
After [[people/Abimelech_2|Abimelech]] there arose to save Israel [[people/Tola_2|Tola]] the son of [[people/Puah_2|Puah]], the son of [[people/Dodo|Dodo]], a man of Issachar; and he lived in Shamir in the hill country of Ephraim. ^1

He judged Israel twenty-three years, and died, and was buried in Shamir. ^2

After him arose [[people/Jair_2|Jair]], the Gileadite; and he judged Israel twenty-two years. ^3

He had thirty sons who rode on thirty donkey colts, and they had thirty cities, which are called Havvoth Jair to this day, which are in the land of Gilead. ^4

[[people/Jair_2|Jair]] died, and was buried in Kamon. ^5

The children of [[people/Jacob|Israel]] again did that which was evil in the sight of Yahweh, and served the Baals, and the Ashtaroth, and the gods of Syria, and the gods of Sidon, and the gods of Moab, and the gods of the children of Ammon, and the gods of the Philistines; and they forsook Yahweh, and didn't serve him. ^6

The anger of Yahweh was kindled against Israel, and he sold them into the hand of the Philistines, and into the hand of the children of Ammon. ^7

They vexed and oppressed the children of [[people/Jacob|Israel]] that year: eighteen years [oppressed they] all the children of Israel that were beyond the Jordan in the land of the Amorites, which is in Gilead. ^8

The children of [[people/Ben-ammi|Ammon]] passed over the Jordan to fight also against Judah, and against Benjamin, and against the house of Ephraim; so that Israel was sore distressed. ^9

The children of [[people/Jacob|Israel]] cried to Yahweh, saying, We have sinned against you, even because we have forsaken our [[people/YHVH|God]], and have served the Baals. ^10

Yahweh said to the children of [[people/Jacob|Israel]], Didn't I save you from the Egyptians, and from the Amorites, from the children of [[people/Ben-ammi|Ammon]], and from the Philistines? ^11

The Sidonians also, and the Amalekites, and the Maonites, did oppress you; and you cried to me, and I saved you out of their hand. ^12

Yet you have forsaken me, and served other gods: therefore I will save you no more. ^13

Go and cry to the gods which you have chosen; let them save you in the time of your distress. ^14

The children of [[people/Jacob|Israel]] said to Yahweh, We have sinned: do you to us whatever seems good to you; only deliver us, we pray you, this day. ^15

They put away the foreign gods from among them, and served Yahweh; and his soul was grieved for the misery of Israel. ^16

Then the children of [[people/Ben-ammi|Ammon]] were gathered together, and encamped in Gilead.  The children of [[people/Jacob|Israel]] assembled themselves together, and encamped in Mizpah. ^17

The people, the princes of Gilead, said one to another, What man is he who will begin to fight against the children of [[people/Ben-ammi|Ammon]]? he shall be head over all the inhabitants of Gilead. ^18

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