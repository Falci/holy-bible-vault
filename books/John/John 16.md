---
type: chapter
book: John 
book_id: 43 
chapter: 16
verses: 33
---
# John 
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
## Chapter 16
"These things have I spoken to you, so that you wouldn't be caused to stumble. ^1

They will put you out of the synagogues.  Yes, the time comes that whoever kills you will think that he offers service to [[people/YHVH|God]]. ^2

They will do these things{TR adds "to you"} because they have not known the [[people/YHVH_2|Father]], nor me. ^3

But I have told you these things, so that when the time comes, you may remember that I told you about them.  I didn't tell you these things from the beginning, because I was with you. ^4

But now I am going to him who sent me, and none of you asks me, 'Where are you going?' ^5

But because I have told you these things, sorrow has filled your heart. ^6

Nevertheless I tell you the truth:  It is to your advantage that I go away, for if I don't go away, the Counselor won't come to you. But if I go, I will send him to you. ^7

When he has come, he will convict the world about sin, about righteousness, and about judgment; ^8

about sin, because they don't believe in me; ^9

about righteousness, because I am going to my [[people/YHVH_2|Father]], and you won't see me any more; ^10

about judgment, because the prince of this world has been judged. ^11

"I have yet many things to tell you, but you can't bear them now. ^12

However when he, the Spirit of truth, has come, he will guide you into all truth, for he will not speak from himself; but whatever he hears, he will speak.  He will declare to you things that are coming. ^13

He will glorify me, for he will take from what is mine, and will declare it to you. ^14

All things whatever the [[people/YHVH_2|Father]] has are mine; therefore I said that he takes{TR reads "will take" instead of "takes"} of mine, and will declare it to you. ^15

A little while, and you will not see me.  Again a little while, and you will see me." ^16

Some of his disciples therefore said to one another, "What is this that he says to us, 'A little while, and you won't see me, and again a little while, and you will see me;' and, 'Because I go to the [[people/YHVH_2|Father]]?'" ^17

They said therefore, "What is this that he says, 'A little while?' We don't know what he is saying." ^18

Therefore [[people/YHVH|Jesus]] perceived that they wanted to ask him, and he said to them, "Do you inquire among yourselves concerning this, that I said, 'A little while, and you won't see me, and again a little while, and you will see me?' ^19

Most certainly I tell you, that you will weep and lament, but the world will rejoice.  You will be sorrowful, but your sorrow will be turned into joy. ^20

A woman, when she gives birth, has sorrow, because her time has come. But when she has delivered the child, she doesn't remember the anguish any more, for the joy that a human being is born into the world. ^21

Therefore you now have sorrow, but I will see you again, and your heart will rejoice, and no one will take your joy away from you. ^22

"In that day you will ask me no questions.  Most certainly I tell you, whatever you may ask of the [[people/YHVH_2|Father]] in my name, he will give it to you. ^23

Until now, you have asked nothing in my name.  Ask, and you will receive, that your joy may be made full. ^24

I have spoken these things to you in figures of speech. But the time is coming when I will no more speak to you in figures of speech, but will tell you plainly about the [[people/YHVH_2|Father]]. ^25

In that day you will ask in my name; and I don't say to you, that I will pray to the [[people/YHVH_2|Father]] for you, ^26

for the [[people/YHVH_2|Father]] himself loves you, because you have loved me, and have believed that I came forth from God. ^27

I came out from the [[people/YHVH_2|Father]], and have come into the world. Again, I leave the world, and go to the Father." ^28

His disciples said to him, "Behold, now you speak plainly, and speak no figures of speech. ^29

Now we know that you know all things, and don't need for anyone to question you.  By this we believe that you came forth from [[people/YHVH|God]]." ^30

[[people/YHVH|Jesus]] answered them, "Do you now believe? ^31

Behold, the time is coming, yes, and has now come, that you will be scattered, everyone to his own place, and you will leave me alone.  Yet I am not alone, because the [[people/YHVH_2|Father]] is with me. ^32

I have told you these things, that in me you may have peace. In the world you have oppression; but cheer up! I have overcome the world." ^33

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