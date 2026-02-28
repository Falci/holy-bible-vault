---
type: chapter
book: John 
book_id: 43 
chapter: 14
verses: 31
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
## Chapter 14
"Don't let your heart be troubled.  Believe in [[people/YHVH_2|God]]. Believe also in me. ^1

In my [[people/YHVH_2|Father]]'s house are many homes.  If it weren't so, I would have told you.  I am going to prepare a place for you. ^2

If I go and prepare a place for you, I will come again, and will receive you to myself; that where I am, you may be there also. ^3

Where I go, you know, and you know the way." ^4

[[people/Thomas|Thomas]] said to him, "[[people/YHVH|Lord]], we don't know where you are going. How can we know the way?" ^5

[[people/YHVH|Jesus]] said to him, "I am the way, the truth, and the life. No one comes to the [[people/YHVH_2|Father]], except through me. ^6

If you had known me, you would have known my [[people/YHVH_2|Father]] also. From now on, you know him, and have seen him." ^7

[[people/Philip|Philip]] said to him, "[[people/YHVH|Lord]], show us the [[people/YHVH_2|Father]], and that will be enough for us." ^8

[[people/YHVH|Jesus]] said to him, "Have I been with you such a long time, and do you not know me, [[people/Philip|Philip]]?  He who has seen me has seen the [[people/YHVH_2|Father]]. How do you say, 'Show us the Father?' ^9

Don't you believe that I am in the [[people/YHVH_2|Father]], and the Father in me? The words that I tell you, I speak not from myself; but the Father who lives in me does his works. ^10

Believe me that I am in the [[people/YHVH_2|Father]], and the Father in me; or else believe me for the very works' sake. ^11

Most certainly I tell you, he who believes in me, the works that I do, he will do also; and he will do greater works than these, because I am going to my [[people/YHVH_2|Father]]. ^12

Whatever you will ask in my name, that will I do, that the [[people/YHVH_2|Father]] may be glorified in the [[people/YHVH|Son]]. ^13

If you will ask anything in my name, I will do it. ^14

If you love me, keep my commandments. ^15

I will pray to the [[people/YHVH_2|Father]], and he will give you another Counselor,{Greek Parakleton:  Counselor, Helper, Intercessor, Advocate, and Comfortor.} that he may be with you forever,-- ^16

the Spirit of truth, whom the world can't receive; for it doesn't see him, neither knows him.  You know him, for he lives with you, and will be in you. ^17

I will not leave you orphans.  I will come to you. ^18

Yet a little while, and the world will see me no more; but you will see me.  Because I live, you will live also. ^19

In that day you will know that I am in my [[people/YHVH_2|Father]], and you in me, and I in you. ^20

One who has my commandments, and keeps them, that person is one who loves me.  One who loves me will be loved by my [[people/YHVH_2|Father]], and I will love him, and will reveal myself to him." ^21

[[people/Thaddaeus|Judas]] (not Iscariot) said to him, "[[people/YHVH|Lord]], what has happened that you are about to reveal yourself to us, and not to the world?" ^22

[[people/YHVH|Jesus]] answered him, "If a man loves me, he will keep my word. My [[people/YHVH_2|Father]] will love him, and we will come to him, and make our home with him. ^23

He who doesn't love me doesn't keep my words.  The word which you hear isn't mine, but the [[people/YHVH_2|Father]]'s who sent me. ^24

I have said these things to you, while still living with you. ^25

But the Counselor, the Holy Spirit, whom the Father will send in my name, he will teach you all things, and will remind you of all that I said to you. ^26

Peace I leave with you.  My peace I give to you; not as the world gives, give I to you.  Don't let your heart be troubled, neither let it be fearful. ^27

You heard how I told you, 'I go away, and I come to you.' If you loved me, you would have rejoiced, because I said 'I am going to my [[people/YHVH_2|Father]];' for the Father is greater than I. ^28

Now I have told you before it happens so that, when it happens, you may believe. ^29

I will no more speak much with you, for the prince of the world comes, and he has nothing in me. ^30

But that the world may know that I love the [[people/YHVH_2|Father]], and as the Father commanded me, even so I do.  Arise, let us go from here. ^31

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