---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 4
verses: 22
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
## Chapter 4
The word of [[people/Samuel_2|Samuel]] came to all Israel.  Now Israel went out against the Philistines to battle, and encamped beside Ebenezer: and the Philistines encamped in Aphek. ^1

The Philistines put themselves in array against Israel: and when they joined battle, Israel was struck before the Philistines; and they killed of the army in the field about four thousand men. ^2

When the people were come into the camp, the elders of Israel said, Why has Yahweh struck us today before the Philistines?  Let us get the ark of the covenant of Yahweh out of Shiloh to us, that it may come among us, and save us out of the hand of our enemies. ^3

So the people sent to Shiloh; and they brought from there the ark of the covenant of Yahweh of Armies, who sits [above] the cherubim: and the two sons of [[people/Eli|Eli]], [[people/Hophni|Hophni]] and [[people/Phinehas_2|Phinehas]], were there with the ark of the covenant of [[people/YHVH|God]]. ^4

When the ark of the covenant of Yahweh came into the camp, all Israel shouted with a great shout, so that the earth rang again. ^5

When the Philistines heard the noise of the shout, they said, What means the noise of this great shout in the camp of the Hebrews?  They understood that the ark of Yahweh was come into the camp. ^6

The Philistines were afraid, for they said, [[people/YHVH|God]] is come into the camp.  They said, Woe to us! for there has not been such a thing heretofore. ^7

Woe to us! who shall deliver us out of the hand of these mighty gods? these are the gods that struck the Egyptians with all manner of plagues in the wilderness. ^8

Be strong, and behave yourselves like men, O you Philistines, that you not be servants to the Hebrews, as they have been to you: quit yourselves like men, and fight. ^9

The Philistines fought, and Israel was struck, and they fled every man to his tent:  and there was a very great slaughter; for there fell of Israel thirty thousand footmen. ^10

The ark of [[people/YHVH|God]] was taken; and the two sons of [[people/Eli|Eli]], [[people/Hophni|Hophni]] and [[people/Phinehas_2|Phinehas]], were slain. ^11

There ran a man of Benjamin out of the army, and came to Shiloh the same day, with his clothes torn, and with earth on his head. ^12

When he came, behold, [[people/Eli|Eli]] was sitting on his seat by the road watching; for his heart trembled for the ark of [[people/YHVH|God]]. When the man came into the city, and told it, all the city cried out. ^13

When [[people/Eli|Eli]] heard the noise of the crying, he said, What means the noise of this tumult?  The man hurried, and came and told Eli. ^14

Now [[people/Eli|Eli]] was ninety-eight years old; and his eyes were set, so that he could not see. ^15

The man said to [[people/Eli|Eli]], I am he who came out of the army, and I fled today out of the army.  He said, How went the matter, my son? ^16

He who brought the news answered, Israel is fled before the Philistines, and there has been also a great slaughter among the people, and your two sons also, [[people/Hophni|Hophni]] and [[people/Phinehas_2|Phinehas]], are dead, and the ark of [[people/YHVH|God]] is taken. ^17

It happened, when he made mention of the ark of [[people/YHVH|God]], that [[[people/Eli|Eli]]] fell from off his seat backward by the side of the gate; and his neck broke, and he died:  for he was an old man, and heavy. He had judged Israel forty years. ^18

His daughter-in-law, [[people/Phinehas_2|Phinehas]]' wife, was with child, near to be delivered:  and when she heard the news that the ark of [[people/YHVH|God]] was taken, and that her father-in-law and her husband were dead, she bowed herself and brought forth; for her pains came on her. ^19

About the time of her death the women who stood by her said to her, Don't be afraid; for you have brought forth a son. But she didn't answer, neither did she regard it. ^20

She named the child [[people/Ichabod|Ichabod]], saying, The glory is departed from Israel; because the ark of [[people/YHVH|God]] was taken, and because of her father-in-law and her husband. ^21

She said, The glory is departed from Israel; for the ark of [[people/YHVH|God]] is taken. ^22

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