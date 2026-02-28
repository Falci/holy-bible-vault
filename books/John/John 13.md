---
type: chapter
book: John 
book_id: 43 
chapter: 13
verses: 38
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
## Chapter 13
Now before the feast of the Passover, [[people/YHVH|Jesus]], knowing that his time had come that he would depart from this world to the [[people/YHVH_2|Father]], having loved his own who were in the world, he loved them to the end. ^1

After supper, [[people/Satan|the devil]] having already put into the heart of [[people/Judas|Judas Iscariot]], [[people/Simon_7|Simon]]'s son, to betray him, ^2

Jesus, knowing that the [[people/YHVH_2|Father]] had given all things into his hands, and that he came forth from [[people/YHVH_2|God]], and was going to God, ^3

arose from supper, and laid aside his outer garments. He took a towel, and wrapped a towel around his waist. ^4

Then he poured water into the basin, and began to wash the disciples' feet, and to wipe them with the towel that was wrapped around him. ^5

Then he came to [[people/Simon|Simon Peter]].  He said to him, "[[people/YHVH|Lord]], do you wash my feet?" ^6

[[people/YHVH|Jesus]] answered him, "You don't know what I am doing now, but you will understand later." ^7

[[people/Simon|Peter]] said to him, "You will never wash my feet!" [[people/YHVH|Jesus]] answered him, "If I don't wash you, you have no part with me." ^8

[[people/Simon|Simon Peter]] said to him, "[[people/YHVH|Lord]], not my feet only, but also my hands and my head!" ^9

[[people/YHVH|Jesus]] said to him, "Someone who has bathed only needs to have his feet washed, but is completely clean.  You are clean, but not all of you." ^10

For he knew him who would betray him, therefore he said, "You are not all clean." ^11

So when he had washed their feet, put his outer garment back on, and sat down again, he said to them, "Do you know what I have done to you? ^12

You call me, '[[people/YHVH|Teacher]]' and '[[people/YHVH|Lord]].' You say so correctly, for so I am. ^13

If I then, the [[people/YHVH|Lord]] and the [[people/YHVH|Teacher]], have washed your feet, you also ought to wash one another's feet. ^14

For I have given you an example, that you also should do as I have done to you. ^15

Most certainly I tell you, a servant is not greater than his lord, neither one who is sent greater than he who sent him. ^16

If you know these things, blessed are you if you do them. ^17

I don't speak concerning all of you.  I know whom I have chosen. But that the Scripture may be fulfilled, 'He who eats bread with me has lifted up his heel against me.'{Psalm 41:9} ^18

From now on, I tell you before it happens, that when it happens, you may believe that I am he. ^19

Most certainly I tell you, he who receives whomever I send, receives me; and he who receives me, receives him who sent me." ^20

When [[people/YHVH|Jesus]] had said this, he was troubled in spirit, and testified, "Most certainly I tell you that one of you will betray me." ^21

The disciples looked at one another, perplexed about whom he spoke. ^22

One of his disciples, whom [[people/YHVH|Jesus]] loved, was at the table, leaning against Jesus' breast. ^23

[[people/Simon|Simon Peter]] therefore beckoned to him, and said to him, "Tell us who it is of whom he speaks." ^24

He, leaning back, as he was, on [[people/YHVH|Jesus]]' breast, asked him, "[[people/YHVH|Lord]], who is it?" ^25

[[people/YHVH|Jesus]] therefore answered, "It is he to whom I will give this piece of bread when I have dipped it." So when he had dipped the piece of bread, he gave it to [[people/Judas|Judas]], the son of [[people/Simon_7|Simon Iscariot]]. ^26

After the piece of bread, then [[people/Satan|Satan]] entered into him. Then [[people/YHVH|Jesus]] said to him, "What you do, do quickly." ^27

Now no man at the table knew why he said this to him. ^28

For some thought, because [[people/Judas|Judas]] had the money box, that [[people/YHVH|Jesus]] said to him, "Buy what things we need for the feast," or that he should give something to the poor. ^29

Therefore, having received that morsel, he went out immediately. It was night. ^30

When he had gone out, [[people/YHVH|Jesus]] said, "Now the [[people/YHVH|Son of Man]] has been glorified, and [[people/YHVH_2|God]] has been glorified in him. ^31

If [[people/YHVH_2|God]] has been glorified in him, God will also glorify him in himself, and he will glorify him immediately. ^32

Little children, I will be with you a little while longer. You will seek me, and as I said to the Jews, 'Where I am going, you can't come,' so now I tell you. ^33

A new commandment I give to you, that you love one another, just like I have loved you; that you also love one another. ^34

By this everyone will know that you are my disciples, if you have love for one another." ^35

[[people/Simon|Simon Peter]] said to him, "[[people/YHVH|Lord]], where are you going?" [[people/YHVH|Jesus]] answered, "Where I am going, you can't follow now, but you will follow afterwards." ^36

[[people/Simon|Peter]] said to him, "[[people/YHVH|Lord]], why can't I follow you now? I will lay down my life for you." ^37

[[people/YHVH|Jesus]] answered him, "Will you lay down your life for me? Most certainly I tell you, the rooster won't crow until you have denied me three times. ^38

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