---
type: chapter
book: Genesis 
book_id: 1 
chapter: 47
verses: 31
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
## Chapter 47
Then [[people/Joseph|Joseph]] went in and told [[people/Pharaoh_2|Pharaoh]], and said, "My father and my brothers, with their flocks, their herds, and all that they own, have come out of the land of Canaan; and behold, they are in the land of Goshen." ^1

From among his brothers he took five men, and presented them to [[people/Pharaoh_2|Pharaoh]]. ^2

[[people/Pharaoh_2|Pharaoh]] said to his brothers, "What is your occupation?" They said to Pharaoh, "Your servants are shepherds, both we, and our fathers." ^3

They said to [[people/Pharaoh_2|Pharaoh]], "We have come to live as foreigners in the land, for there is no pasture for your servants' flocks. For the famine is severe in the land of Canaan.  Now therefore, please let your servants dwell in the land of Goshen." ^4

[[people/Pharaoh_2|Pharaoh]] spoke to [[people/Joseph|Joseph]], saying, "Your father and your brothers have come to you. ^5

The land of Egypt is before you.  Make your father and your brothers dwell in the best of the land.  Let them dwell in the land of Goshen.  If you know any able men among them, then put them in charge of my livestock." ^6

[[people/Joseph|Joseph]] brought in [[people/Jacob|Jacob]], his father, and set him before [[people/Pharaoh_2|Pharaoh]], and Jacob blessed Pharaoh. ^7

[[people/Pharaoh_2|Pharaoh]] said to [[people/Jacob|Jacob]], "How many are the days of the years of your life?" ^8

[[people/Jacob|Jacob]] said to [[people/Pharaoh_2|Pharaoh]], "The days of the years of my pilgrimage are one hundred thirty years.  Few and evil have been the days of the years of my life, and they have not attained to the days of the years of the life of my fathers in the days of their pilgrimage." ^9

[[people/Jacob|Jacob]] blessed [[people/Pharaoh_2|Pharaoh]], and went out from the presence of Pharaoh. ^10

[[people/Joseph|Joseph]] placed his father and his brothers, and gave them a possession in the land of Egypt, in the best of the land, in the land of Rameses, as [[people/Pharaoh_2|Pharaoh]] had commanded. ^11

[[people/Joseph|Joseph]] nourished his father, his brothers, and all of his father's household, with bread, according to their families. ^12

There was no bread in all the land; for the famine was very severe, so that the land of Egypt and the land of Canaan fainted by reason of the famine. ^13

[[people/Joseph|Joseph]] gathered up all the money that was found in the land of Egypt, and in the land of Canaan, for the grain which they bought: and Joseph brought the money into [[people/Pharaoh_2|Pharaoh]]'s house. ^14

When the money was all spent in the land of Egypt, and in the land of Canaan, all the Egyptians came to [[people/Joseph|Joseph]], and said, "Give us bread, for why should we die in your presence? For our money fails." ^15

[[people/Joseph|Joseph]] said, "Give me your livestock; and I will give you food for your livestock, if your money is gone." ^16

They brought their livestock to [[people/Joseph|Joseph]], and Joseph gave them bread in exchange for the horses, and for the flocks, and for the herds, and for the donkeys:  and he fed them with bread in exchange for all their livestock for that year. ^17

When that year was ended, they came to him the second year, and said to him, "We will not hide from my lord how our money is all spent, and the herds of livestock are my lord's. There is nothing left in the sight of my lord, but our bodies, and our lands. ^18

Why should we die before your eyes, both we and our land? Buy us and our land for bread, and we and our land will be servants to [[people/Pharaoh_2|Pharaoh]].  Give us seed, that we may live, and not die, and that the land won't be desolate." ^19

So [[people/Joseph|Joseph]] bought all the land of Egypt for [[people/Pharaoh_2|Pharaoh]], for the Egyptians sold every man his field, because the famine was severe on them, and the land became Pharaoh's. ^20

As for the people, he moved them to the cities from one end of the border of Egypt even to the other end of it. ^21

Only he didn't buy the land of the priests, for the priests had a portion from [[people/Pharaoh_2|Pharaoh]], and ate their portion which Pharaoh gave them. That is why they didn't sell their land. ^22

Then [[people/Joseph|Joseph]] said to the people, "Behold, I have bought you and your land today for [[people/Pharaoh_2|Pharaoh]].  Behold, here is seed for you, and you shall sow the land. ^23

It will happen at the harvests, that you shall give a fifth to [[people/Pharaoh_2|Pharaoh]], and four parts will be your own, for seed of the field, for your food, for them of your households, and for food for your little ones." ^24

They said, "You have saved our lives!  Let us find favor in the sight of my lord, and we will be [[people/Pharaoh_2|Pharaoh]]'s servants." ^25

[[people/Joseph|Joseph]] made it a statute concerning the land of Egypt to this day, that [[people/Pharaoh_2|Pharaoh]] should have the fifth. Only the land of the priests alone didn't become Pharaoh's. ^26

Israel lived in the land of Egypt, in the land of Goshen; and they got themselves possessions therein, and were fruitful, and multiplied exceedingly. ^27

[[people/Jacob|Jacob]] lived in the land of Egypt seventeen years. So the days of Jacob, the years of his life, were one hundred forty-seven years. ^28

The time drew near that [[people/Jacob|Israel]] must die, and he called his son [[people/Joseph|Joseph]], and said to him, "If now I have found favor in your sight, please put your hand under my thigh, and deal kindly and truly with me. Please don't bury me in Egypt, ^29

but when I sleep with my fathers, you shall carry me out of Egypt, and bury me in their burying place." He said, "I will do as you have said." ^30

He said, "Swear to me," and he swore to him.  [[people/Jacob|Israel]] bowed himself on the bed's head. ^31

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