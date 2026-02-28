---
type: chapter
book: Judges 
book_id: 7 
chapter: 3
verses: 31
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
## Chapter 3
Now these are the nations which Yahweh left, to prove Israel by them, even as many [of Israel] as had not known all the wars of Canaan; ^1

only that the generations of the children of [[people/Jacob|Israel]] might know, to teach them war, at the least such as before knew nothing of it: ^2

[namely], the five lords of the Philistines, and all the Canaanites, and the Sidonians, and the Hivites who lived on Mount Lebanon, from Mount Baal Hermon to the entrance of Hamath. ^3

They were [left], to prove Israel by them, to know whether they would listen to the commandments of Yahweh, which he commanded their fathers by [[people/Moses|Moses]]. ^4

The children of [[people/Jacob|Israel]] lived among the Canaanites, the Hittites, and the Amorites, and the Perizzites, and the Hivites, and the Jebusites: ^5

and they took their daughters to be their wives, and gave their own daughters to their sons and served their gods. ^6

The children of [[people/Jacob|Israel]] did that which was evil in the sight of Yahweh, and forgot Yahweh their God, and served the Baals and the Asheroth. ^7

Therefore the anger of Yahweh was kindled against [[people/Jacob|Israel]], and he sold them into the hand of Cushan Rishathaim king of Mesopotamia: and the children of Israel served Cushan Rishathaim eight years. ^8

When the children of [[people/Jacob|Israel]] cried to Yahweh, Yahweh raised up a savior to the children of Israel, who saved them, even [[people/Othniel|Othniel]] the son of [[people/Kenaz_2|Kenaz]], [[people/Caleb|Caleb]]'s younger brother. ^9

The Spirit of Yahweh came on him, and he judged Israel; and he went out to war, and Yahweh delivered Cushan Rishathaim king of Mesopotamia into his hand:  and his hand prevailed against Cushan Rishathaim. ^10

The land had rest forty years.  [[people/Othniel|Othniel]] the son of [[people/Kenaz_2|Kenaz]] died. ^11

The children of [[people/Jacob|Israel]] again did that which was evil in the sight of Yahweh:  and Yahweh strengthened [[people/Eglon|Eglon]] the king of Moab against Israel, because they had done that which was evil in the sight of Yahweh. ^12

He gathered to him the children of [[people/Ben-ammi|Ammon]] and [[people/Amalek|Amalek]]; and he went and struck Israel, and they possessed the city of palm trees. ^13

The children of [[people/Jacob|Israel]] served [[people/Eglon|Eglon]] the king of Moab eighteen years. ^14

But when the children of [[people/Jacob|Israel]] cried to Yahweh, Yahweh raised them up a savior, [[people/Ehud|Ehud]] the son of [[people/Gera_2|Gera]], the Benjamite, a man left-handed. The children of Israel sent tribute by him to [[people/Eglon|Eglon]] the king of Moab. ^15

[[people/Ehud|Ehud]] made him a sword which had two edges, a cubit in length; and he girded it under his clothing on his right thigh. ^16

He offered the tribute to [[people/Eglon|Eglon]] king of Moab:  now Eglon was a very fat man. ^17

When he had made an end of offering the tribute, he sent away the people who bore the tribute. ^18

But he himself turned back from the quarries that were by Gilgal, and said, I have a secret errand to you, king.  He said, Keep silence.  All who stood by him went out from him. ^19

[[people/Ehud|Ehud]] came to him; and he was sitting by himself alone in the cool upper room.  Ehud said, I have a message from [[people/YHVH|God]] to you. He arose out of his seat. ^20

[[people/Ehud|Ehud]] put forth his left hand, and took the sword from his right thigh, and thrust it into his body: ^21

and the haft also went in after the blade; and the fat closed on the blade, for he didn't draw the sword out of his body; and it came out behind. ^22

Then [[people/Ehud|Ehud]] went forth into the porch, and shut the doors of the upper room on him, and locked them. ^23

Now when he was gone out, his servants came; and they saw, and behold, the doors of the upper room were locked; and they said, Surely he is covering his feet in the upper chamber. ^24

They waited until they were ashamed; and behold, he didn't open the doors of the upper room:  therefore they took the key, and opened [them], and behold, their lord was fallen down dead on the earth. ^25

[[people/Ehud|Ehud]] escaped while they waited, and passed beyond the quarries, and escaped to Seirah. ^26

It happened, when he had come, that he blew a trumpet in the hill country of Ephraim; and the children of [[people/Jacob|Israel]] went down with him from the hill country, and he before them. ^27

He said to them, Follow after me; for Yahweh has delivered your enemies the Moabites into your hand.  They went down after him, and took the fords of the Jordan against the Moabites, and didn't allow a man to pass over. ^28

They struck of Moab at that time about ten thousand men, every lusty man, and every man of valor; and there escaped not a man. ^29

So Moab was subdued that day under the hand of Israel. The land had rest eighty years. ^30

After him was [[people/Shamgar|Shamgar]] the son of [[people/Anath|Anath]], who struck of the Philistines six hundred men with an oxgoad: and he also saved Israel. ^31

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