---
type: chapter
book: Judges 
book_id: 7 
chapter: 12
verses: 15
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
## Chapter 12
The men of Ephraim were gathered together, and passed northward; and they said to [[people/Jephthah|Jephthah]], Why did you pass over to fight against the children of [[people/Ben-ammi|Ammon]], and didn't call us to go with you? we will burn your house on you with fire. ^1

[[people/Jephthah|Jephthah]] said to them, I and my people were at great strife with the children of [[people/Ben-ammi|Ammon]]; and when I called you, you didn't save me out of their hand. ^2

When I saw that you didn't save me, I put my life in my hand, and passed over against the children of [[people/Ben-ammi|Ammon]], and Yahweh delivered them into my hand:  why then are you come up to me this day, to fight against me? ^3

Then [[people/Jephthah|Jephthah]] gathered together all the men of Gilead, and fought with Ephraim; and the men of Gilead struck Ephraim, because they said, You are fugitives of Ephraim, you Gileadites, in the midst of Ephraim, [and] in the midst of Manasseh. ^4

The Gileadites took the fords of the Jordan against the Ephraimites. It was so, that when [any of] the fugitives of Ephraim said, Let me go over, the men of Gilead said to him, Are you an Ephraimite?  If he said, No; ^5

then said they to him, Say now Shibboleth; and he said Sibboleth; for he couldn't manage to pronounce it right:  then they laid hold on him, and killed him at the fords of the Jordan. There fell at that time of Ephraim forty-two thousand. ^6

[[people/Jephthah|Jephthah]] judged Israel six years.  Then died Jephthah the Gileadite, and was buried in [one of] the cities of Gilead. ^7

After him [[people/Ibzan|Ibzan]] of Bethlehem judged Israel. ^8

He had thirty sons; and thirty daughters he sent abroad, and thirty daughters he brought in from abroad for his sons. He judged Israel seven years. ^9

[[people/Ibzan|Ibzan]] died, and was buried at Bethlehem. ^10

After him [[people/Elon_3|Elon]] the Zebulunite judged Israel; and he judged Israel ten years. ^11

[[people/Elon_3|Elon]] the Zebulunite died, and was buried in Aijalon in the land of Zebulun. ^12

After him [[people/Abdon|Abdon]] the son of [[people/Hillel|Hillel]] the Pirathonite judged Israel. ^13

He had forty sons and thirty sons' sons, who rode on seventy donkey colts:  and he judged Israel eight years. ^14

[[people/Abdon|Abdon]] the son of [[people/Hillel|Hillel]] the Pirathonite died, and was buried in Pirathon in the land of Ephraim, in the hill country of the Amalekites. ^15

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