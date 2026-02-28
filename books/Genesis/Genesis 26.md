---
type: chapter
book: Genesis 
book_id: 1 
chapter: 26
verses: 35
---
# Genesis 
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
## Chapter 26
There was a famine in the land, besides the first famine that was in the days of [[people/Abram|Abraham]].  [[people/Isaac|Isaac]] went to [[people/Abimelech|Abimelech]] king of the Philistines, to Gerar. ^1

Yahweh appeared to him, and said, "Don't go down into Egypt. Live in the land I will tell you about. ^2

Sojourn in this land, and I will be with you, and will bless you. For to you, and to your seed, I will give all these lands, and I will establish the oath which I swore to [[people/Abram|Abraham]] your father. ^3

I will multiply your seed as the stars of the sky, and will give to your seed all these lands.  In your seed will all the nations of the earth be blessed, ^4

because [[people/Abram|Abraham]] obeyed my voice, and kept my charge, my commandments, my statutes, and my laws." ^5

[[people/Isaac|Isaac]] lived in Gerar. ^6

The men of the place asked him about his wife.  He said, "She is my sister," for he was afraid to say, "My wife," lest, he thought, "the men of the place might kill me for [[people/Rebekah|Rebekah]], because she is beautiful to look at." ^7

It happened, when he had been there a long time, that [[people/Abimelech|Abimelech]] king of the Philistines looked out at a window, and saw, and, behold, [[people/Isaac|Isaac]] was caressing [[people/Rebekah|Rebekah]], his wife. ^8

[[people/Abimelech|Abimelech]] called [[people/Isaac|Isaac]], and said, "Behold, surely she is your wife. Why did you say, 'She is my sister?'"  Isaac said to him, "Because I said, 'Lest I die because of her.'" ^9

[[people/Abimelech|Abimelech]] said, "What is this you have done to us? One of the people might easily have lain with your wife, and you would have brought guilt on us!" ^10

[[people/Abimelech|Abimelech]] charged all the people, saying, "He who touches this man or his wife will surely be put to death." ^11

[[people/Isaac|Isaac]] sowed in that land, and reaped in the same year one hundred times what he planted.  Yahweh blessed him. ^12

The man grew great, and grew more and more until he became very great. ^13

He had possessions of flocks, possessions of herds, and a great household.  The Philistines envied him. ^14

Now all the wells which his father's servants had dug in the days of [[people/Abram|Abraham]] his father, the Philistines had stopped, and filled with earth. ^15

[[people/Abimelech|Abimelech]] said to [[people/Isaac|Isaac]], "Go from us, for you are much mightier than we." ^16

[[people/Isaac|Isaac]] departed from there, encamped in the valley of Gerar, and lived there. ^17

[[people/Isaac|Isaac]] dug again the wells of water, which they had dug in the days of [[people/Abram|Abraham]] his father.  For the Philistines had stopped them after the death of Abraham.  He called their names after the names by which his father had called them. ^18

[[people/Isaac|Isaac]]'s servants dug in the valley, and found there a well of springing water. ^19

The herdsmen of Gerar argued with [[people/Isaac|Isaac]]'s herdsmen, saying, "The water is ours."  He called the name of the well Esek, because they contended with him. ^20

They dug another well, and they argued over that, also. He called the name of it Sitnah. ^21

He left that place, and dug another well.  They didn't argue over that one.  He called it Rehoboth.  He said, "For now Yahweh has made room for us, and we will be fruitful in the land." ^22

He went up from there to Beersheba. ^23

Yahweh appeared to him the same night, and said, "I am the [[people/YHVH|God]] of [[people/Abram|Abraham]] your father.  Don't be afraid, for I am with you, and will bless you, and multiply your seed for my servant Abraham's sake." ^24

He built an altar there, and called on the name of Yahweh, and pitched his tent there.  There [[people/Isaac|Isaac]]'s servants dug a well. ^25

Then [[people/Abimelech|Abimelech]] went to him from Gerar, and [[people/Ahuzzath|Ahuzzath]] his friend, and [[people/Phicol|Phicol]] the captain of his army. ^26

[[people/Isaac|Isaac]] said to them, "Why have you come to me, since you hate me, and have sent me away from you?" ^27

They said, "We saw plainly that Yahweh was with you. We said, 'Let there now be an oath between us, even between us and you, and let us make a covenant with you, ^28

that you will do us no harm, as we have not touched you, and as we have done to you nothing but good, and have sent you away in peace.'  You are now the blessed of Yahweh." ^29

He made them a feast, and they ate and drank. ^30

They rose up some time in the morning, and swore one to another. Isaac sent them away, and they departed from him in peace. ^31

It happened the same day, that [[people/Isaac|Isaac]]'s servants came, and told him concerning the well which they had dug, and said to him, "We have found water." ^32

He called it Shibah.{Shibah means "oath" or "seven."} Therefore the name of the city is Beersheba{Beersheba means "well of the oath" or "well of the seven"} to this day. ^33

When [[people/Esau|Esau]] was forty years old, he took as wife [[people/Judith|Judith]], the daughter of [[people/Beeri|Beeri]] the Hittite, and [[people/Basemath|Basemath]], the daughter of [[people/Elon|Elon]] the Hittite. ^34

They grieved [[people/Isaac|Isaac]]'s and [[people/Rebekah|Rebekah]]'s spirits. ^35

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