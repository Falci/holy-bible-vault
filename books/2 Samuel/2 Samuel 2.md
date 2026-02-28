---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 2
verses: 32
---
# 2 Samuel 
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
## Chapter 2
It happened after this, that [[people/David|David]] inquired of Yahweh, saying, Shall I go up into any of the cities of Judah?  Yahweh said to him, Go up.  David said, Where shall I go up? He said, To Hebron. ^1

So [[people/David|David]] went up there, and his two wives also, [[people/Ahinoam_2|Ahinoam]] the Jezreelitess, and [[people/Abigail|Abigail]] the wife of [[people/Nabal|Nabal]] the Carmelite. ^2

His men who were with him did [[people/David|David]] bring up, every man with his household:  and they lived in the cities of Hebron. ^3

The men of Judah came, and there they anointed [[people/David|David]] king over the house of Judah.  They told David, saying, The men of Jabesh Gilead were those who buried [[people/Saul|Saul]]. ^4

[[people/David|David]] sent messengers to the men of Jabesh Gilead, and said to them, Blessed be you of Yahweh, that you have shown this kindness to your lord, even to [[people/Saul|Saul]], and have buried him. ^5

Now Yahweh show loving kindness and truth to you: and I also will requite you this kindness, because you have done this thing. ^6

Now therefore let your hands be strong, and be you valiant; for [[people/Saul|Saul]] your lord is dead, and also the house of Judah have anointed me king over them. ^7

Now [[people/Abner|Abner]] the son of [[people/Ner|Ner]], captain of [[people/Saul|Saul]]'s army, had taken Ishbosheth the son of Saul, and brought him over to Mahanaim; ^8

and he made him king over Gilead, and over the Ashurites, and over Jezreel, and over Ephraim, and over Benjamin, and over all Israel. ^9

Ishbosheth, [[people/Saul|Saul]]'s son, was forty years old when he began to reign over Israel, and he reigned two years. But the house of Judah followed [[people/David|David]]. ^10

The time that [[people/David|David]] was king in Hebron over the house of Judah was seven years and six months. ^11

[[people/Abner|Abner]] the son of [[people/Ner|Ner]], and the servants of Ishbosheth the son of [[people/Saul|Saul]], went out from Mahanaim to Gibeon. ^12

[[people/Joab|Joab]] the son of [[people/Zeruiah|Zeruiah]], and the servants of [[people/David|David]], went out, and met them by the pool of Gibeon; and they sat down, the one on the one side of the pool, and the other on the other side of the pool. ^13

[[people/Abner|Abner]] said to [[people/Joab|Joab]], Please let the young men arise and play before us.  Joab said, Let them arise. ^14

Then they arose and went over by number:  twelve for Benjamin, and for Ishbosheth the son of [[people/Saul|Saul]], and twelve of the servants of [[people/David|David]]. ^15

They caught everyone his fellow by the head, and [thrust] his sword in his fellow's side; so they fell down together: therefore that place was called Helkath Hazzurim, which is in Gibeon. ^16

The battle was very severe that day:  and [[people/Abner|Abner]] was beaten, and the men of Israel, before the servants of [[people/David|David]]. ^17

The three sons of [[people/Zeruiah|Zeruiah]] were there, [[people/Joab|Joab]], and [[people/Abishai|Abishai]], and [[people/Asahel|Asahel]]: and Asahel was as light of foot as a wild gazelle. ^18

[[people/Asahel|Asahel]] pursued after [[people/Abner|Abner]]; and in going he didn't turn to the right hand nor to the left from following Abner. ^19

Then [[people/Abner|Abner]] looked behind him, and said, Is it you, [[people/Asahel|Asahel]]? He answered, It is I. ^20

[[people/Abner|Abner]] said to him, Turn you aside to your right hand or to your left, and lay you hold on one of the young men, and take you his armor. But [[people/Asahel|Asahel]] would not turn aside from following him. ^21

[[people/Abner|Abner]] said again to [[people/Asahel|Asahel]], Turn you aside from following me: why should I strike you to the ground? how then should I hold up my face to [[people/Joab|Joab]] your brother? ^22

However he refused to turn aside:  therefore [[people/Abner|Abner]] with the hinder end of the spear struck him in the body, so that the spear came out behind him; and he fell down there, and died in the same place: and it happened, that as many as came to the place where [[people/Asahel|Asahel]] fell down and died stood still. ^23

But [[people/Joab|Joab]] and [[people/Abishai|Abishai]] pursued after [[people/Abner|Abner]]:  and the sun went down when they were come to the hill of Ammah, that lies before Giah by the way of the wilderness of Gibeon. ^24

The children of Benjamin gathered themselves together after [[people/Abner|Abner]], and became one band, and stood on the top of a hill. ^25

Then [[people/Abner|Abner]] called to [[people/Joab|Joab]], and said, "Shall the sword devour forever? Don't you know that it will be bitterness in the latter end? How long shall it be then, before you bid the people return from following their brothers?" ^26

[[people/Joab|Joab]] said, As [[people/YHVH|God]] lives, if you had not spoken, surely then in the morning the people had gone away, nor followed everyone his brother. ^27

So [[people/Joab|Joab]] blew the trumpet; and all the people stood still, and pursued after Israel no more, neither fought they any more. ^28

[[people/Abner|Abner]] and his men went all that night through the Arabah; and they passed over the Jordan, and went through all Bithron, and came to Mahanaim. ^29

[[people/Joab|Joab]] returned from following [[people/Abner|Abner]]:  and when he had gathered all the people together, there lacked of [[people/David|David]]'s servants nineteen men and [[people/Asahel|Asahel]]. ^30

But the servants of [[people/David|David]] had struck of Benjamin, and of [[people/Abner|Abner]]'s men, [so that] three hundred sixty men died. ^31

They took up [[people/Asahel|Asahel]], and buried him in the tomb of his father, which was in Bethlehem.  [[people/Joab|Joab]] and his men went all night, and the day broke on them at Hebron. ^32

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