---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 15
verses: 35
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
## Chapter 15
[[people/Samuel_2|Samuel]] said to [[people/Saul|Saul]], Yahweh sent me to anoint you to be king over his people, over Israel:  now therefore listen you to the voice of the words of Yahweh. ^1

Thus says Yahweh of Armies, I have marked that which [[people/Amalek|Amalek]] did to Israel, how he set himself against him in the way, when he came up out of Egypt. ^2

Now go and strike [[people/Amalek|Amalek]], and utterly destroy all that they have, and don't spare them; but kill both man and woman, infant and suckling, ox and sheep, camel and donkey. ^3

[[people/Saul|Saul]] summoned the people, and numbered them in Telaim, two hundred thousand footmen, and ten thousand men of Judah. ^4

[[people/Saul|Saul]] came to the city of Amalek, and laid wait in the valley. ^5

[[people/Saul|Saul]] said to the Kenites, Go, depart, get you down from among the Amalekites, lest I destroy you with them; for you shown kindness to all the children of Israel, when they came up out of Egypt. So the Kenites departed from among the Amalekites. ^6

[[people/Saul|Saul]] struck the Amalekites, from Havilah as you go to Shur, that is before Egypt. ^7

He took [[people/Agag_2|Agag]] the king of the Amalekites alive, and utterly destroyed all the people with the edge of the sword. ^8

But [[people/Saul|Saul]] and the people spared [[people/Agag_2|Agag]], and the best of the sheep, and of the oxen, and of the fatlings, and the lambs, and all that was good, and wouldn't utterly destroy them:  but everything that was vile and refuse, that they destroyed utterly. ^9

Then came the word of Yahweh to [[people/Samuel_2|Samuel]], saying, ^10

It grieves me that I have set up [[people/Saul|Saul]] to be king; for he is turned back from following me, and has not performed my commandments. [[people/Samuel_2|Samuel]] was angry; and he cried to Yahweh all night. ^11

[[people/Samuel_2|Samuel]] rose early to meet [[people/Saul|Saul]] in the morning; and it was told Samuel, saying, Saul came to Carmel, and behold, he set him up a monument, and turned, and passed on, and went down to Gilgal. ^12

[[people/Samuel_2|Samuel]] came to [[people/Saul|Saul]]; and Saul said to him, Blessed are you by Yahweh:  I have performed the commandment of Yahweh. ^13

[[people/Samuel_2|Samuel]] said, What means then this bleating of the sheep in my ears, and the lowing of the oxen which I hear? ^14

[[people/Saul|Saul]] said, They have brought them from the Amalekites: for the people spared the best of the sheep and of the oxen, to sacrifice to Yahweh your God; and the rest we have utterly destroyed. ^15

Then [[people/Samuel_2|Samuel]] said to [[people/Saul|Saul]], Stay, and I will tell you what Yahweh has said to me this night.  He said to him, Say on. ^16

[[people/Samuel_2|Samuel]] said, "Though you were little in your own sight, weren't you made the head of the tribes of Israel?  Yahweh anointed you king over Israel; ^17

and Yahweh sent you on a journey, and said, 'Go, and utterly destroy the sinners the Amalekites, and fight against them until they are consumed.' ^18

Why then didn't you obey the voice of Yahweh, but flew on the spoil, and did that which was evil in the sight of Yahweh?" ^19

[[people/Saul|Saul]] said to [[people/Samuel_2|Samuel]], Yes, I have obeyed the voice of Yahweh, and have gone the way which Yahweh sent me, and have brought [[people/Agag_2|Agag]] the king of Amalek, and have utterly destroyed the Amalekites. ^20

But the people took of the spoil, sheep and oxen, the chief of the devoted things, to sacrifice to Yahweh your God in Gilgal. ^21

[[people/Samuel_2|Samuel]] said, Has Yahweh as great delight in burnt offerings and sacrifices, as in obeying the voice of Yahweh?  Behold, to obey is better than sacrifice, and to listen than the fat of rams. ^22

For rebellion is as the sin of witchcraft, and stubbornness is as idolatry and teraphim.  Because you have rejected the word of Yahweh, he has also rejected you from being king. ^23

[[people/Saul|Saul]] said to [[people/Samuel_2|Samuel]], I have sinned; for I have transgressed the commandment of Yahweh, and your words, because I feared the people, and obeyed their voice. ^24

Now therefore, please pardon my sin, and turn again with me, that I may worship Yahweh. ^25

[[people/Samuel_2|Samuel]] said to [[people/Saul|Saul]], I will not return with you; for you have rejected the word of Yahweh, and Yahweh has rejected you from being king over Israel. ^26

As [[people/Samuel_2|Samuel]] turned about to go away, [Saul] laid hold on the skirt of his robe, and it tore. ^27

[[people/Samuel_2|Samuel]] said to him, Yahweh has torn the kingdom of Israel from you this day, and has given it to a neighbor of yours who is better than you. ^28

Also the Strength of Israel will not lie nor repent; for he is not a man, that he should repent. ^29

Then he said, I have sinned:  yet honor me now, Please, before the elders of my people, and before Israel, and turn again with me, that I may worship Yahweh your God. ^30

So [[people/Samuel_2|Samuel]] turned again after [[people/Saul|Saul]]; and Saul worshiped Yahweh. ^31

Then said [[people/Samuel_2|Samuel]], Bring you here to me [[people/Agag_2|Agag]] the king of the Amalekites.  Agag came to him cheerfully. Agag said, Surely the bitterness of death is past. ^32

[[people/Samuel_2|Samuel]] said, As your sword has made women childless, so shall your mother be childless among women.  Samuel hewed [[people/Agag_2|Agag]] in pieces before Yahweh in Gilgal. ^33

Then [[people/Samuel_2|Samuel]] went to Ramah; and [[people/Saul|Saul]] went up to his house to Gibeah of Saul. ^34

[[people/Samuel_2|Samuel]] came no more to see [[people/Saul|Saul]] until the day of his death; for Samuel mourned for Saul:  and Yahweh grieved that he had made Saul king over Israel. ^35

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