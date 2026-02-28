---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 22
verses: 29
---
# Proverbs 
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
A good name is more desirable than great riches, and loving favor is better than silver and gold. ^1

The rich and the poor have this in common:  Yahweh is the maker of them all. ^2

A prudent man sees danger, and hides himself; but the simple pass on, and suffer for it. ^3

The result of humility and the fear of Yahweh is wealth, honor, and life. ^4

Thorns and snares are in the path of the wicked: whoever guards his soul stays from them. ^5

Train up a child in the way he should go, and when he is old he will not depart from it. ^6

The rich rule over the poor.  The borrower is servant to the lender. ^7

He who sows wickedness reaps trouble, and the rod of his fury will be destroyed. ^8

He who has a generous eye will be blessed; for he shares his food with the poor. ^9

Drive out the mocker, and strife will go out; yes, quarrels and insults will stop. ^10

He who loves purity of heart and speaks gracefully is the king's friend. ^11

The eyes of Yahweh watch over knowledge; but he frustrates the words of the unfaithful. ^12

The sluggard says, "There is a lion outside!  I will be killed in the streets!" ^13

The mouth of an adulteress is a deep pit:  he who is under Yahweh's wrath will fall into it. ^14

Folly is bound up in the heart of a child:  the rod of discipline drives it far from him. ^15

Whoever oppresses the poor for his own increase and whoever gives to the rich, both come to poverty. ^16

Turn your ear, and listen to the words of the wise. Apply your heart to my teaching. ^17

For it is a pleasant thing if you keep them within you, if all of them are ready on your lips. ^18

That your trust may be in Yahweh, I teach you today, even you. ^19

Haven't I written to you thirty excellent things of counsel and knowledge, ^20

To teach you truth, reliable words, to give sound answers to the ones who sent you? ^21

Don't exploit the poor, because he is poor; and don't crush the needy in court; ^22

for Yahweh will plead their case, and plunder the life of those who plunder them. ^23

Don't befriend a hot-tempered man, and don't associate with one who harbors anger: ^24

lest you learn his ways, and ensnare your soul. ^25

Don't you be one of those who strike hands, of those who are collateral for debts. ^26

If you don't have means to pay, why should he take away your bed from under you? ^27

Don't move the ancient boundary stone, which your fathers have set up. ^28

Do you see a man skilled in his work?  He will serve kings. He won't serve obscure men. ^29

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