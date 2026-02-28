---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 10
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
## Chapter 10
Then [[people/Samuel_2|Samuel]] took the vial of oil, and poured it on his head, and kissed him, and said, Isn't it that Yahweh has anointed you to be prince over his inheritance? ^1

When you are departed from me today, then you shall find two men by [[people/Rachel|Rachel]]'s tomb, in the border of Benjamin at Zelzah; and they will tell you, The donkeys which you went to seek are found; and behold, your father has left off caring for the donkeys, and is anxious for you, saying, What shall I do for my son? ^2

Then shall you go on forward from there, and you shall come to the oak of Tabor; and there shall meet you there three men going up to [[people/YHVH|God]] to Bethel, one carrying three kids, and another carrying three loaves of bread, and another carrying a bottle of wine: ^3

and they will greet you, and give you two loaves of bread, which you shall receive of their hand. ^4

After that you shall come to the hill of [[people/YHVH|God]], where is the garrison of the Philistines:  and it shall happen, when you are come there to the city, that you shall meet a band of prophets coming down from the high place with a psaltery, and a tambourine, and a pipe, and a harp, before them; and they will be prophesying: ^5

and the Spirit of Yahweh will come mightily on you, and you shall prophesy with them, and shall be turned into another man. ^6

Let it be, when these signs are come to you, that you do as occasion shall serve you; for [[people/YHVH|God]] is with you. ^7

You shall go down before me to Gilgal; and behold, I will come down to you, to offer burnt offerings, and to sacrifice sacrifices of peace offerings:  seven days shall you wait, until I come to you, and show you what you shall do. ^8

It was so, that when he had turned his back to go from [[people/Samuel_2|Samuel]], [[people/YHVH|God]] gave him another heart:  and all those signs happened that day. ^9

When they came there to the hill, behold, a band of prophets met him; and the Spirit of [[people/YHVH|God]] came mightily on him, and he prophesied among them. ^10

It happened, when all who knew him before saw that, behold, he prophesied with the prophets, then the people said one to another, What is this that is come to the son of [[people/Kish|Kish]]?  Is [[people/Saul|Saul]] also among the prophets? ^11

One of the same place answered, Who is their father? Therefore it became a proverb, Is [[people/Saul|Saul]] also among the prophets? ^12

When he had made an end of prophesying, he came to the high place. ^13

[[people/Saul|Saul]]'s uncle said to him and to his servant, Where went you? He said, To seek the donkeys; and when we saw that they were not found, we came to [[people/Samuel_2|Samuel]]. ^14

[[people/Saul|Saul]]'s uncle said, Tell me, Please, what [[people/Samuel_2|Samuel]] said to you. ^15

[[people/Saul|Saul]] said to his uncle, He told us plainly that the donkeys were found.  But concerning the matter of the kingdom, of which [[people/Samuel_2|Samuel]] spoke, he didn't tell him. ^16

[[people/Samuel_2|Samuel]] called the people together to Yahweh to Mizpah; ^17

and he said to the children of Israel, Thus says Yahweh, the God of Israel, I brought up Israel out of Egypt, and I delivered you out of the hand of the Egyptians, and out of the hand of all the kingdoms that oppressed you: ^18

but you have this day rejected your [[people/YHVH|God]], who himself saves you out of all your calamities and your distresses; and you have said to him, [No], but set a king over us. Now therefore present yourselves before Yahweh by your tribes, and by your thousands. ^19

So [[people/Samuel_2|Samuel]] brought all the tribes of [[people/Jacob|Israel]] near, and the tribe of [[people/Benjamin|Benjamin]] was taken. ^20

He brought the tribe of [[people/Benjamin|Benjamin]] near by their families; and the family of the Matrites was taken; and [[people/Saul|Saul]] the son of [[people/Kish|Kish]] was taken:  but when they sought him, he could not be found. ^21

Therefore they asked of Yahweh further, Is there yet a man to come here?  Yahweh answered, Behold, he has hid himself among the baggage. ^22

They ran and fetched him there; and when he stood among the people, he was higher than any of the people from his shoulders and upward. ^23

[[people/Samuel_2|Samuel]] said to all the people, "You see him whom Yahweh has chosen, that there is none like him among all the people?" All the people shouted, and said, [Long] live the king. ^24

Then [[people/Samuel_2|Samuel]] told the people the manner of the kingdom, and wrote it in a book, and laid it up before Yahweh. Samuel sent all the people away, every man to his house. ^25

[[people/Saul|Saul]] also went to his house to Gibeah; and there went with him the army, whose hearts [[people/YHVH|God]] had touched. ^26

But certain worthless fellows said, How shall this man save us? They despised him, and brought him no present. But he held his peace. ^27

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