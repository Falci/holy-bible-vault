---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 18
verses: 30
---
# Leviticus 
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
## Chapter 18
Yahweh said to [[people/Moses|Moses]], ^1

"Speak to the children of [[people/Jacob|Israel]], and say to them, 'I am Yahweh your God. ^2

You shall not do as they do in the land of Egypt, where you lived: and you shall not do as they do in the land of Canaan, where I am bringing you; neither shall you walk in their statutes. ^3

You shall do my ordinances, and you shall keep my statutes, and walk in them:  I am Yahweh your God. ^4

You shall therefore keep my statutes and my ordinances; which if a man does, he shall live in them:  I am Yahweh. ^5

"'None of you shall approach anyone who are his close relatives, to uncover their nakedness:  I am Yahweh. ^6

"'You shall not uncover the nakedness of your father, nor the nakedness of your mother:  she is your mother. You shall not uncover her nakedness. ^7

"'You shall not uncover the nakedness of your father's wife: it is your father's nakedness. ^8

"'You shall not uncover the nakedness of your sister, the daughter of your father, or the daughter of your mother, whether born at home, or born abroad. ^9

"'You shall not uncover the nakedness of your son's daughter, or of your daughter's daughter, even their nakedness: for theirs is your own nakedness. ^10

"'You shall not uncover the nakedness of your father's wife's daughter, conceived by your father, since she is your sister. ^11

"'You shall not uncover the nakedness of your father's sister: she is your father's near kinswoman. ^12

"'You shall not uncover the nakedness of your mother's sister: for she is your mother's near kinswoman. ^13

"'You shall not uncover the nakedness of your father's brother, you shall not approach his wife:  she is your aunt. ^14

"'You shall not uncover the nakedness of your daughter-in-law: she is your son's wife.  You shall not uncover her nakedness. ^15

"'You shall not uncover the nakedness of your brother's wife: it is your brother's nakedness. ^16

"'You shall not uncover the nakedness of a woman and her daughter. You shall not take her son's daughter, or her daughter's daughter, to uncover her nakedness; they are near kinswomen: it is wickedness. ^17

"'You shall not take a wife to her sister, to be a rival, to uncover her nakedness, while her sister is yet alive. ^18

"'You shall not approach a woman to uncover her nakedness, as long as she is impure by her uncleanness. ^19

"'You shall not lie carnally with your neighbor's wife, and defile yourself with her. ^20

"'You shall not give any of your children to sacrifice to Molech; neither shall you profane the name of your [[people/YHVH|God]]:  I am Yahweh. ^21

"'You shall not lie with a man, as with a woman. That is detestable. ^22

"'You shall not lie with any animal to defile yourself with it; neither shall any woman give herself to an animal, to lie down with it:  it is a perversion. ^23

"'Don't defile yourselves in any of these things: for in all these the nations which I am casting out before you were defiled. ^24

The land was defiled:  therefore I punished its iniquity, and the land vomited out her inhabitants. ^25

You therefore shall keep my statutes and my ordinances, and shall not do any of these abominations; neither the native-born, nor the stranger who lives as a foreigner among you; ^26

(for all these abominations have the men of the land done, that were before you, and the land became defiled); ^27

that the land not vomit you out also, when you defile it, as it vomited out the nation that was before you. ^28

"'For whoever shall do any of these abominations, even the souls that do them shall be cut off from among their people. ^29

Therefore you shall keep my charge, that you do not practice any of these abominable customs, which were practiced before you, and that you do not defile yourselves with them: I am Yahweh your God.'" ^30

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