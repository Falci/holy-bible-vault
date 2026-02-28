---
type: chapter
book: Acts 
book_id: 44 
chapter: 22
verses: 30
---
# Acts 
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
"Brothers and fathers, listen to the defense which I now make to you." ^1

When they heard that he spoke to them in the Hebrew language, they were even more quiet.  He said, ^2

"I am indeed a Jew, born in Tarsus of Cilicia, but brought up in this city at the feet of [[people/Gamaliel_2|Gamaliel]], instructed according to the strict manner of the law of our fathers, being zealous for [[people/YHVH|God]], even as you all are this day. ^3

I persecuted this Way to the death, binding and delivering into prisons both men and women. ^4

As also the high priest and all the council of the elders testify, from whom also I received letters to the brothers, and traveled to Damascus to bring them also who were there to Jerusalem in bonds to be punished. ^5

It happened that, as I made my journey, and came close to Damascus, about noon, suddenly there shone from the sky a great light around me. ^6

I fell to the ground, and heard a voice saying to me, '[[people/Saul_2|Saul]], Saul, why are you persecuting me?' ^7

I answered, 'Who are you, [[people/YHVH|Lord]]?'  He said to me, 'I am [[people/YHVH|Jesus]] of Nazareth, whom you persecute.' ^8

"Those who were with me indeed saw the light and were afraid, but they didn't understand the voice of him who spoke to me. ^9

I said, 'What shall I do, [[people/YHVH|Lord]]?'  The Lord said to me, 'Arise, and go into Damascus.  There you will be told about all things which are appointed for you to do.' ^10

When I couldn't see for the glory of that light, being led by the hand of those who were with me, I came into Damascus. ^11

One [[people/Ananias_2|Ananias]], a devout man according to the law, well reported of by all the Jews who lived in Damascus, ^12

came to me, and standing by me said to me, 'Brother [[people/Saul_2|Saul]], receive your sight!'  In that very hour I looked up at him. ^13

He said, 'The God of our fathers has appointed you to know his will, and to see the [[people/YHVH|Righteous One]], and to hear a voice from his mouth. ^14

For you will be a witness for him to all men of what you have seen and heard. ^15

Now why do you wait?  Arise, be baptized, and wash away your sins, calling on the name of the Lord.' ^16

"It happened that, when I had returned to Jerusalem, and while I prayed in the temple, I fell into a trance, ^17

and saw him saying to me, 'Hurry and get out of Jerusalem quickly, because they will not receive testimony concerning me from you.' ^18

I said, '[[people/YHVH|Lord]], they themselves know that I imprisoned and beat in every synagogue those who believed in you. ^19

When the blood of [[people/Stephen|Stephen]], your witness, was shed, I also was standing by, and consenting to his death, and guarding the cloaks of those who killed him.' ^20

"He said to me, 'Depart, for I will send you out far from here to the Gentiles.'" ^21

They listened to him until he said that; then they lifted up their voice, and said, "Rid the earth of this fellow, for he isn't fit to live!" ^22

As they cried out, and threw off their cloaks, and threw dust into the air, ^23

the commanding officer commanded him to be brought into the barracks, ordering him to be examined by scourging, that he might know for what crime they shouted against him like that. ^24

When they had tied him up with thongs, [[people/Saul_2|Paul]] asked the centurion who stood by, "Is it lawful for you to scourge a man who is a Roman, and not found guilty?" ^25

When the centurion heard it, he went to the commanding officer and told him, "Watch what you are about to do, for this man is a Roman!" ^26

The commanding officer came and asked him, "Tell me, are you a Roman?"  He said, "Yes." ^27

The commanding officer answered, "I bought my citizenship for a great price."  [[people/Saul_2|Paul]] said, "But I was born a Roman." ^28

Immediately those who were about to examine him departed from him, and the commanding officer also was afraid when he realized that he was a Roman, because he had bound him. ^29

But on the next day, desiring to know the truth about why he was accused by the Jews, he freed him from the bonds, and commanded the chief priests and all the council to come together, and brought [[people/Saul_2|Paul]] down and set him before them. ^30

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