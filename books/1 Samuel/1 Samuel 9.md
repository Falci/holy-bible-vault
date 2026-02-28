---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 9
verses: 27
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
## Chapter 9
Now there was a man of Benjamin, whose name was [[people/Kish|Kish]], the son of [[people/Abiel|Abiel]], the son of [[people/Zeror|Zeror]], the son of [[people/Becorath|Becorath]], the son of [[people/Aphiah|Aphiah]], the son of a Benjamite, a mighty man of valor. ^1

He had a son, whose name was [[people/Saul|Saul]], an impressive young man; and there was not among the children of [[people/Jacob|Israel]] a better person than he.  From his shoulders and upward he was higher than any of the people. ^2

The donkeys of [[people/Kish|Kish]], [[people/Saul|Saul]]'s father, were lost.  Kish said to Saul his son, Take now one of the servants with you, and arise, go seek the donkeys. ^3

He passed through the hill country of Ephraim, and passed through the land of Shalishah, but they didn't find them: then they passed through the land of Shaalim, and there they weren't there:  and he passed through the land of the Benjamites, but they didn't find them. ^4

When they had come to the land of Zuph, [[people/Saul|Saul]] said to his servant who was with him, Come, and let us return, lest my father leave off caring for the donkeys, and be anxious for us. ^5

He said to him, See now, there is in this city a man of [[people/YHVH|God]], and he is a man who is held in honor; all that he says comes surely to pass:  now let us go there; peradventure he can tell us concerning our journey whereon we go. ^6

Then said [[people/Saul|Saul]] to his servant, But, behold, if we go, what shall we bring the man? for the bread is spent in our vessels, and there is not a present to bring to the man of [[people/YHVH|God]]: what have we? ^7

The servant answered [[people/Saul|Saul]] again, and said, Behold, I have in my hand the fourth part of a shekel of silver: that will I give to the man of [[people/YHVH|God]], to tell us our way. ^8

(In earlier times in Israel, when a man went to inquire of [[people/YHVH|God]], thus he said, Come, and let us go to the seer; for he who is now called a Prophet was before called a Seer.) ^9

Then said [[people/Saul|Saul]] to his servant, Well said; come, let us go. So they went to the city where the man of [[people/YHVH|God]] was. ^10

As they went up the ascent to the city, they found young maidens going out to draw water, and said to them, Is the seer here? ^11

They answered them, and said, He is; behold, [he is] before you: make haste now, for he is come today into the city; for the people have a sacrifice today in the high place: ^12

as soon as you are come into the city, you shall immediately find him, before he goes up to the high place to eat; for the people will not eat until he come, because he does bless the sacrifice; [and] afterwards they eat who are invited. Now therefore get you up; for at this time you shall find him. ^13

They went up to the city; [and] as they came within the city, behold, [[people/Samuel_2|Samuel]] came out toward them, to go up to the high place. ^14

Now Yahweh had revealed to [[people/Samuel_2|Samuel]] a day before [[people/Saul|Saul]] came, saying, ^15

Tomorrow about this time I will send you a man out of the land of Benjamin, and you shall anoint him to be prince over my people Israel; and he shall save my people out of the hand of the Philistines:  for I have looked on my people, because their cry is come to me. ^16

When [[people/Samuel_2|Samuel]] saw [[people/Saul|Saul]], Yahweh said to him, Behold, the man of whom I spoke to you! this same shall have authority over my people. ^17

Then [[people/Saul|Saul]] drew near to [[people/Samuel_2|Samuel]] in the gate, and said, Tell me, Please, where the seer's house is. ^18

[[people/Samuel_2|Samuel]] answered [[people/Saul|Saul]], and said, I am the seer; go up before me to the high place, for you shall eat with me today: and in the morning I will let you go, and will tell you all that is in your heart. ^19

As for your donkeys who were lost three days ago, don't set your mind on them; for they are found. For whom is all that is desirable in Israel?  Is it not for you, and for all your father's house? ^20

[[people/Saul|Saul]] answered, Am I not a Benjamite, of the smallest of the tribes of Israel? and my family the least of all the families of the tribe of [[people/Benjamin|Benjamin]]? why then speak you to me after this manner? ^21

[[people/Samuel_2|Samuel]] took [[people/Saul|Saul]] and his servant, and brought them into the guest room, and made them sit in the best place among those who were invited, who were about thirty persons. ^22

[[people/Samuel_2|Samuel]] said to the cook, Bring the portion which I gave you, of which I said to you, Set it by you. ^23

The cook took up the thigh, and that which was on it, and set it before [[people/Saul|Saul]].  [[[people/Samuel_2|Samuel]]] said, Behold, that which has been reserved! set it before you and eat; because to the appointed time has it been kept for you, for I said, I have invited the people. So Saul ate with Samuel that day. ^24

When they were come down from the high place into the city, he talked with [[people/Saul|Saul]] on the housetop. ^25

They arose early:  and it happened about the spring of the day, that [[people/Samuel_2|Samuel]] called to [[people/Saul|Saul]] on the housetop, saying, Up, that I may send you away.  Saul arose, and they went out both of them, he and Samuel, abroad. ^26

As they were going down at the end of the city, [[people/Samuel_2|Samuel]] said to [[people/Saul|Saul]], Bid the servant pass on before us (and he passed on), but stand you still first, that I may cause you to hear the word of [[people/YHVH|God]]. ^27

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