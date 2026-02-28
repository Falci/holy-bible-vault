---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 22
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
## Chapter 22
[[people/David|David]] therefore departed there, and escaped to the cave of Adullam: and when his brothers and all his father's house heard it, they went down there to him. ^1

Everyone who was in distress, and everyone who was in debt, and everyone who was discontented, gathered themselves to him; and he became captain over them:  and there were with him about four hundred men. ^2

[[people/David|David]] went there to Mizpeh of Moab:  and he said to the king of Moab, Please let my father and my mother come forth, [and be] with you, until I know what [[people/YHVH|God]] will do for me. ^3

He brought them before the king of Moab:  and they lived with him all the while that [[people/David|David]] was in the stronghold. ^4

The prophet [[people/Gad_2|Gad]] said to [[people/David|David]], Don't stay in the stronghold; depart, and get you into the land of Judah.  Then David departed, and came into the forest of Hereth. ^5

[[people/Saul|Saul]] heard that [[people/David|David]] was discovered, and the men who were with him: now Saul was sitting in Gibeah, under the tamarisk tree in Ramah, with his spear in his hand, and all his servants were standing about him. ^6

[[people/Saul|Saul]] said to his servants who stood about him, Hear now, you Benjamites; will [[people/David|the son of Jesse]] give everyone of you fields and vineyards, will he make you all captains of thousands and captains of hundreds, ^7

that all of you have conspired against me, and there is none who discloses to me when my son makes a league with [[people/David|the son of Jesse]], and there is none of you who is sorry for me, or discloses to me that my son has stirred up my servant against me, to lie in wait, as at this day? ^8

Then answered [[people/Doeg|Doeg]] the Edomite, who stood by the servants of [[people/Saul|Saul]], and said, I saw [[people/David|the son of Jesse]] coming to Nob, to [[people/Ahimelech|Ahimelech]] the son of [[people/Ahitub|Ahitub]]. ^9

He inquired of Yahweh for him, and gave him food, and gave him the sword of [[people/Goliath|Goliath]] the Philistine. ^10

Then the king sent to call [[people/Ahimelech|Ahimelech]] the priest, the son of [[people/Ahitub|Ahitub]], and all his father's house, the priests who were in Nob: and they came all of them to the king. ^11

[[people/Saul|Saul]] said, Hear now, you son of [[people/Ahitub|Ahitub]].  He answered, Here I am, my lord. ^12

[[people/Saul|Saul]] said to him, Why have you conspired against me, you and [[people/David|the son of Jesse]], in that you have given him bread, and a sword, and have inquired of [[people/YHVH|God]] for him, that he should rise against me, to lie in wait, as at this day? ^13

Then [[people/Ahimelech|Ahimelech]] answered the king, and said, Who among all your servants is so faithful as [[people/David|David]], who is the king's son-in-law, and is taken into your council, and is honorable in your house? ^14

Have I today begun to inquire of [[people/YHVH|God]] for him? be it far from me: don't let the king impute anything to his servant, nor to all the house of my father; for your servant knows nothing of all this, less or more. ^15

The king said, You shall surely die, [[people/Ahimelech|Ahimelech]], you, and all your father's house. ^16

The king said to the guard who stood about him, Turn, and kill the priests of Yahweh; because their hand also is with [[people/David|David]], and because they knew that he fled, and didn't disclose it to me. But the servants of the king wouldn't put forth their hand to fall on the priests of Yahweh. ^17

The king said to [[people/Doeg|Doeg]], Turn you, and fall on the priests. Doeg the Edomite turned, and he fell on the priests, and he killed on that day eighty-five persons who wore a linen ephod. ^18

Nob, the city of the priests, struck he with the edge of the sword, both men and women, children and nursing babies, and oxen and donkeys and sheep, with the edge of the sword. ^19

One of the sons of [[people/Ahimelech|Ahimelech]], the son of [[people/Ahitub|Ahitub]], named [[people/Abiathar|Abiathar]], escaped, and fled after [[people/David|David]]. ^20

[[people/Abiathar|Abiathar]] told [[people/David|David]] that [[people/Saul|Saul]] had slain Yahweh's priests. ^21

[[people/David|David]] said to [[people/Abiathar|Abiathar]], I knew on that day, when [[people/Doeg|Doeg]] the Edomite was there, that he would surely tell [[people/Saul|Saul]]:  I have occasioned [the death] of all the persons of your father's house. ^22

Abide you with me, don't be afraid; for he who seeks my life seeks your life:  for with me you shall be in safeguard. ^23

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