---
type: chapter
book: Acts 
book_id: 44 
chapter: 26
verses: 32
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
## Chapter 26
[[people/Agrippa|Agrippa]] said to [[people/Saul_2|Paul]], "You may speak for yourself." Then Paul stretched out his hand, and made his defense. ^1

"I think myself happy, [[people/Agrippa|King Agrippa]], that I am to make my defense before you this day concerning all the things that I am accused by the Jews, ^2

especially because you are expert in all customs and questions which are among the Jews.  Therefore I beg you to hear me patiently. ^3

"Indeed, all the Jews know my way of life from my youth up, which was from the beginning among my own nation and at Jerusalem; ^4

having known me from the first, if they are willing to testify, that after the strictest sect of our religion I lived a Pharisee. ^5

Now I stand here to be judged for the hope of the promise made by [[people/YHVH|God]] to our fathers, ^6

which our twelve tribes, earnestly serving night and day, hope to attain.  Concerning this hope I am accused by the Jews, King Agrippa! ^7

Why is it judged incredible with you, if [[people/YHVH|God]] does raise the dead? ^8

"I myself most certainly thought that I ought to do many things contrary to the name of [[people/YHVH|Jesus of Nazareth]]. ^9

This I also did in Jerusalem.  I both shut up many of the saints in prisons, having received authority from the chief priests, and when they were put to death I gave my vote against them. ^10

Punishing them often in all the synagogues, I tried to make them blaspheme.  Being exceedingly enraged against them, I persecuted them even to foreign cities. ^11

"Whereupon as I traveled to Damascus with the authority and commission from the chief priests, ^12

at noon, O King, I saw on the way a light from the sky, brighter than the sun, shining around me and those who traveled with me. ^13

When we had all fallen to the earth, I heard a voice saying to me in the Hebrew language, '[[people/Saul_2|Saul]], Saul, why are you persecuting me? It is hard for you to kick against the goads.' ^14

"I said, 'Who are you, [[people/YHVH|Lord]]?'  "He said, 'I am [[people/YHVH|Jesus]], whom you are persecuting. ^15

But arise, and stand on your feet, for I have appeared to you for this purpose:  to appoint you a servant and a witness both of the things which you have seen, and of the things which I will reveal to you; ^16

delivering you from the people, and from the Gentiles, to whom I send you, ^17

to open their eyes, that they may turn from darkness to light and from the power of [[people/Satan|Satan]] to [[people/YHVH|God]], that they may receive remission of sins and an inheritance among those who are sanctified by faith in me.' ^18

"Therefore, [[people/Agrippa|King Agrippa]], I was not disobedient to the heavenly vision, ^19

but declared first to them of Damascus, at Jerusalem, and throughout all the country of Judea, and also to the Gentiles, that they should repent and turn to [[people/YHVH|God]], doing works worthy of repentance. ^20

For this reason the Jews seized me in the temple, and tried to kill me. ^21

Having therefore obtained the help that is from [[people/YHVH|God]], I stand to this day testifying both to small and great, saying nothing but what the prophets and [[people/Moses|Moses]] said would happen, ^22

how the [[people/YHVH|Christ]] must suffer, and how, by the resurrection of the dead, he would be first to proclaim light both to these people and to the Gentiles." ^23

As he thus made his defense, [[people/Porcius|Festus]] said with a loud voice, "[[people/Saul_2|Paul]], you are crazy!  Your great learning is driving you insane!" ^24

But he said, "I am not crazy, most excellent [[people/Porcius|Festus]], but boldly declare words of truth and reasonableness. ^25

For the king knows of these things, to whom also I speak freely. For I am persuaded that none of these things is hidden from him, for this has not been done in a corner. ^26

[[people/Agrippa|King Agrippa]], do you believe the prophets?  I know that you believe." ^27

[[people/Agrippa|Agrippa]] said to [[people/Saul_2|Paul]], "With a little persuasion are you trying to make me a Christian?" ^28

[[people/Saul_2|Paul]] said, "I pray to [[people/YHVH|God]], that whether with little or with much, not only you, but also all that hear me this day, might become such as I am, except for these bonds." ^29

The king rose up with the governor, and [[people/Bernice|Bernice]], and those who sat with them. ^30

When they had withdrawn, they spoke one to another, saying, "This man does nothing worthy of death or of bonds." ^31

[[people/Agrippa|Agrippa]] said to [[people/Porcius|Festus]], "This man might have been set free if he had not appealed to [[people/Caesar_2|Caesar]]." ^32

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