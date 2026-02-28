---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 20
verses: 18
---
# Jeremiah 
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
## Chapter 20
Now [[people/Pashhur_2|Pashhur]], the son of [[people/Immer_2|Immer]] the priest, who was chief officer in the house of Yahweh, heard [[people/Jeremiah_6|Jeremiah]] prophesying these things. ^1

Then [[people/Pashhur_2|Pashhur]] struck [[people/Jeremiah_6|Jeremiah]] the prophet, and put him in the stocks that were in the upper gate of Benjamin, which was in the house of Yahweh. ^2

It happened on the next day, that [[people/Pashhur_2|Pashhur]] brought forth [[people/Jeremiah_6|Jeremiah]] out of the stocks.  Then said Jeremiah to him, Yahweh has not called your name Pashhur, but Magormissabib. ^3

For thus says Yahweh, Behold, I will make you a terror to yourself, and to all your friends; and they shall fall by the sword of their enemies, and your eyes shall see it; and I will give all Judah into the hand of the king of Babylon, and he shall carry them captive to Babylon, and shall kill them with the sword. ^4

Moreover I will give all the riches of this city, and all the gains of it, and all the precious things of it, yes, all the treasures of the kings of Judah will I give into the hand of their enemies; and they shall make them a prey, and take them, and carry them to Babylon. ^5

You, [[people/Pashhur_2|Pashhur]], and all who dwell in your house shall go into captivity; and you shall come to Babylon, and there you shall die, and there shall you be buried, you, and all your friends, to whom you have prophesied falsely. ^6

Yahweh, you have persuaded me, and I was persuaded; you are stronger than I, and have prevailed:  I am become a laughing-stock all the day, every one mocks me. ^7

For as often as I speak, I cry out; I cry, Violence and destruction! because the word of Yahweh is made a reproach to me, and a derision, all the day. ^8

If I say, I will not make mention of him, nor speak any more in his name, then there is in my heart as it were a burning fire shut up in my bones, and I am weary with forbearing, and I can't [contain]. ^9

For I have heard the defaming of many, terror on every side. Denounce, and we will denounce him, [say] all my familiar friends, those who watch for my fall; peradventure he will be persuaded, and we shall prevail against him, and we shall take our revenge on him. ^10

But Yahweh is with me as an awesome mighty one:  therefore my persecutors shall stumble, and they shall not prevail; they shall be utterly disappointed, because they have not dealt wisely, even with an everlasting dishonor which shall never be forgotten. ^11

But, Yahweh of Armies, who tests the righteous, who sees the heart and the mind, let me see your vengeance on them; for to you have I revealed my cause. ^12

Sing to Yahweh, praise you Yahweh; for he has delivered the soul of the needy from the hand of evil-doers. ^13

Cursed be the day in which I was born:  don't let the day in which my mother bore me be blessed. ^14

Cursed be the man who brought news to my father, saying, A boy is born to you; making him very glad. ^15

Let that man be as the cities which Yahweh overthrew, and didn't repent:  and let him hear a cry in the morning, and shouting at noontime; ^16

because he didn't kill me from the womb; and so my mother would have been my grave, and her womb always great. ^17

Why came I forth out of the womb to see labor and sorrow, that my days should be consumed with shame? ^18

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