---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 23
verses: 29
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
## Chapter 23
They told [[people/David|David]], saying, Behold, the Philistines are fighting against Keilah, and are robbing the threshing floors. ^1

Therefore [[people/David|David]] inquired of Yahweh, saying, Shall I go and strike these Philistines?  Yahweh said to David, Go, and strike the Philistines, and save Keilah. ^2

[[people/David|David]]'s men said to him, Behold, we are afraid here in Judah: how much more then if we go to Keilah against the armies of the Philistines? ^3

Then [[people/David|David]] inquired of Yahweh yet again.  Yahweh answered him, and said, Arise, go down to Keilah; for I will deliver the Philistines into your hand. ^4

[[people/David|David]] and his men went to Keilah, and fought with the Philistines, and brought away their livestock, and killed them with a great slaughter.  So David saved the inhabitants of Keilah. ^5

It happened, when [[people/Abiathar|Abiathar]] the son of [[people/Ahimelech|Ahimelech]] fled to [[people/David|David]] to Keilah, that he came down with an ephod in his hand. ^6

It was told [[people/Saul|Saul]] that [[people/David|David]] was come to Keilah.  Saul said, [[people/YHVH|God]] has delivered him into my hand; for he is shut in, by entering into a town that has gates and bars. ^7

[[people/Saul|Saul]] summoned all the people to war, to go down to Keilah, to besiege [[people/David|David]] and his men. ^8

[[people/David|David]] knew that [[people/Saul|Saul]] was devising mischief against him; and he said to [[people/Abiathar|Abiathar]] the priest, Bring here the ephod. ^9

Then said [[people/David|David]], O Yahweh, the God of Israel, your servant has surely heard that [[people/Saul|Saul]] seeks to come to Keilah, to destroy the city for my sake. ^10

Will the men of Keilah deliver me up into his hand? will [[people/Saul|Saul]] come down, as your servant has heard? Yahweh, the God of Israel, I beg you, tell your servant. Yahweh said, He will come down. ^11

Then said [[people/David|David]], Will the men of Keilah deliver up to me and my men into the hand of [[people/Saul|Saul]]?  Yahweh said, They will deliver you up. ^12

Then [[people/David|David]] and his men, who were about six hundred, arose and departed out of Keilah, and went wherever they could go. It was told [[people/Saul|Saul]] that David was escaped from Keilah; and he gave up going there. ^13

[[people/David|David]] abode in the wilderness in the strongholds, and remained in the hill country in the wilderness of Ziph. [[people/Saul|Saul]] sought him every day, but [[people/YHVH|God]] didn't deliver him into his hand. ^14

[[people/David|David]] saw that [[people/Saul|Saul]] had come out to seek his life: and David was in the wilderness of Ziph in the wood. ^15

[[people/Jonathan_2|Jonathan]], [[people/Saul|Saul]]'s son, arose, and went to [[people/David|David]] into the wood, and strengthened his hand in [[people/YHVH|God]]. ^16

He said to him, Don't be afraid; for the hand of [[people/Saul|Saul]] my father shall not find you; and you shall be king over Israel, and I shall be next to you; and that also Saul my father knows. ^17

They two made a covenant before Yahweh:  and [[people/David|David]] abode in the wood, and [[people/Jonathan_2|Jonathan]] went to his house. ^18

Then came up the Ziphites to [[people/Saul|Saul]] to Gibeah, saying, Doesn't [[people/David|David]] hide himself with us in the strongholds in the wood, in the hill of Hachilah, which is on the south of the desert? ^19

Now therefore, O king, come down, according to all the desire of your soul to come down; and our part shall be to deliver him up into the king's hand. ^20

[[people/Saul|Saul]] said, Blessed be you of Yahweh; for you have had compassion on me. ^21

Please go make yet more sure, and know and see his place where his haunt is, [and] who has seen him there; for it is told me that he deals very subtly. ^22

See therefore, and take knowledge of all the lurking places where he hides himself, and come you again to me of a certainty, and I will go with you:  and it shall happen, if he be in the land, that I will search him out among all the thousands of Judah. ^23

They arose, and went to Ziph before [[people/Saul|Saul]]:  but [[people/David|David]] and his men were in the wilderness of Maon, in the Arabah on the south of the desert. ^24

[[people/Saul|Saul]] and his men went to seek him.  When [[people/David|David]] was told, he went down to the rock, and stayed in the wilderness of Maon. When Saul heard [that], he pursued after David in the wilderness of Maon. ^25

[[people/Saul|Saul]] went on this side of the mountain, and [[people/David|David]] and his men on that side of the mountain:  and David made haste to get away for fear of Saul; for Saul and his men compassed David and his men round about to take them. ^26

But there came a messenger to [[people/Saul|Saul]], saying, Haste you, and come; for the Philistines have made a raid on the land. ^27

So [[people/Saul|Saul]] returned from pursuing after [[people/David|David]], and went against the Philistines:  therefore they called that place Sela Hammahlekoth. ^28

[[people/David|David]] went up from there, and lived in the strongholds of En Gedi. ^29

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