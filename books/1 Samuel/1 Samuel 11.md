---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 11
verses: 15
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
## Chapter 11
Then [[people/Nahash|Nahash]] the Ammonite came up, and encamped against Jabesh Gilead: and all the men of Jabesh said to Nahash, Make a covenant with us, and we will serve you. ^1

[[people/Nahash|Nahash]] the Ammonite said to them, On this condition will I make it with you, that all your right eyes be put out; and I will lay it for a reproach on all Israel. ^2

The elders of Jabesh said to him, Give us seven days' respite, that we may send messengers to all the borders of Israel; and then, if there be none to save us, we will come out to you. ^3

Then came the messengers to Gibeah of [[people/Saul|Saul]], and spoke these words in the ears of the people:  and all the people lifted up their voice, and wept. ^4

Behold, [[people/Saul|Saul]] came following the oxen out of the field; and Saul said, What ails the people that they weep? They told him the words of the men of Jabesh. ^5

The Spirit of [[people/YHVH|God]] came mightily on [[people/Saul|Saul]] when he heard those words, and his anger was kindled greatly. ^6

He took a yoke of oxen, and cut them in pieces, and sent them throughout all the borders of Israel by the hand of messengers, saying, Whoever doesn't come forth after [[people/Saul|Saul]] and after [[people/Samuel_2|Samuel]], so shall it be done to his oxen. The dread of Yahweh fell on the people, and they came out as one man. ^7

He numbered them in Bezek; and the children of [[people/Jacob|Israel]] were three hundred thousand, and the men of [[people/Judah|Judah]] thirty thousand. ^8

They said to the messengers who came, Thus shall you tell the men of Jabesh Gilead, Tomorrow, by the time the sun is hot, you shall have deliverance.  The messengers came and told the men of Jabesh; and they were glad. ^9

Therefore the men of Jabesh said, Tomorrow we will come out to you, and you shall do with us all that seems good to you. ^10

It was so on the next day, that [[people/Saul|Saul]] put the people in three companies; and they came into the midst of the camp in the morning watch, and struck the Ammonites until the heat of the day: and it happened, that those who remained were scattered, so that no two of them were left together. ^11

The people said to [[people/Samuel_2|Samuel]], Who is he who said, Shall [[people/Saul|Saul]] reign over us? bring the men, that we may put them to death. ^12

[[people/Saul|Saul]] said, There shall not a man be put to death this day; for today Yahweh has worked deliverance in Israel. ^13

Then said [[people/Samuel_2|Samuel]] to the people, Come, and let us go to Gilgal, and renew the kingdom there. ^14

All the people went to Gilgal; and there they made [[people/Saul|Saul]] king before Yahweh in Gilgal; and there they offered sacrifices of peace offerings before Yahweh; and there Saul and all the men of [[people/Jacob|Israel]] rejoiced greatly. ^15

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