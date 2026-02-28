---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 13
verses: 23
---
# 1 Samuel 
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
## Chapter 13
[[people/Saul|Saul]] was [forty] years old when he began to reign; and when he had reigned two years over Israel, ^1

[[people/Saul|Saul]] chose him three thousand men of Israel, of which two thousand were with Saul in Michmash and in the Mount of Bethel, and one thousand were with [[people/Jonathan_2|Jonathan]] in Gibeah of Benjamin: and the rest of the people he sent every man to his tent. ^2

[[people/Jonathan_2|Jonathan]] struck the garrison of the Philistines that was in Geba: and the Philistines heard of it.  [[people/Saul|Saul]] blew the trumpet throughout all the land, saying, Let the Hebrews hear. ^3

All Israel heard say that [[people/Saul|Saul]] had struck the garrison of the Philistines, and also that Israel was had in abomination with the Philistines.  The people were gathered together after Saul to Gilgal. ^4

The Philistines assembled themselves together to fight with Israel, thirty thousand chariots, and six thousand horsemen, and people as the sand which is on the seashore in multitude: and they came up, and encamped in Michmash, eastward of Beth Aven. ^5

When the men of Israel saw that they were in a strait (for the people were distressed), then the people did hide themselves in caves, and in thickets, and in rocks, and in coverts, and in pits. ^6

Now some of the Hebrews had gone over the Jordan to the land of Gad and Gilead; but as for [[people/Saul|Saul]], he was yet in Gilgal, and all the people followed him trembling. ^7

He stayed seven days, according to the set time that [[people/Samuel_2|Samuel]] [had appointed]: but Samuel didn't come to Gilgal; and the people were scattered from him. ^8

[[people/Saul|Saul]] said, Bring here the burnt offering to me, and the peace offerings.  He offered the burnt offering. ^9

It came to pass that as soon as he had made an end of offering the burnt offering, behold, [[people/Samuel_2|Samuel]] came; and [[people/Saul|Saul]] went out to meet him, that he might greet him. ^10

[[people/Samuel_2|Samuel]] said, What have you done?  [[people/Saul|Saul]] said, Because I saw that the people were scattered from me, and that you didn't come within the days appointed, and that the Philistines assembled themselves together at Michmash; ^11

therefore said I, Now will the Philistines come down on me to Gilgal, and I haven't entreated the favor of Yahweh:  I forced myself therefore, and offered the burnt offering. ^12

[[people/Samuel_2|Samuel]] said to [[people/Saul|Saul]], You have done foolishly; you have not kept the commandment of Yahweh your God, which he commanded you: for now would Yahweh have established your kingdom on Israel forever. ^13

But now your kingdom shall not continue:  Yahweh has sought him a man after his own heart, and Yahweh has appointed him to be prince over his people, because you have not kept that which Yahweh commanded you. ^14

[[people/Samuel_2|Samuel]] arose, and got him up from Gilgal to Gibeah of Benjamin. [[people/Saul|Saul]] numbered the people who were present with him, about six hundred men. ^15

[[people/Saul|Saul]], and [[people/Jonathan_2|Jonathan]] his son, and the people who were present with them, abode in Geba of Benjamin:  but the Philistines encamped in Michmash. ^16

The spoilers came out of the camp of the Philistines in three companies:  one company turned to the way that leads to Ophrah, to the land of Shual; ^17

and another company turned the way to Beth Horon; and another company turned the way of the border that looks down on the valley of Zeboim toward the wilderness. ^18

Now there was no smith found throughout all the land of Israel; for the Philistines said, Lest the Hebrews make them swords or spears: ^19

but all the Israelites went down to the Philistines, to sharpen every man his plowshare, mattock, axe, and sickle; ^20

yet they had a file for the mattocks, and for the plowshares, and for the forks, and for the axes, and to set the goads. ^21

So it came to pass in the day of battle, that there was neither sword nor spear found in the hand of any of the people who were with [[people/Saul|Saul]] and [[people/Jonathan_2|Jonathan]]:  but with Saul and with Jonathan his son was there found. ^22

The garrison of the Philistines went out to the pass of Michmash. ^23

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