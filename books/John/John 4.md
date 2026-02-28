---
type: chapter
book: John 
book_id: 43 
chapter: 4
verses: 54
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
## Chapter 4
Therefore when the [[people/YHVH|Lord]] knew that the Pharisees had heard that [[people/YHVH|Jesus]] was making and baptizing more disciples than [[people/John|John]] ^1

(although [[people/YHVH|Jesus]] himself didn't baptize, but his disciples), ^2

he left Judea, and departed into Galilee. ^3

He needed to pass through Samaria. ^4

So he came to a city of Samaria, called Sychar, near the parcel of ground that [[people/Jacob|Jacob]] gave to his son, [[people/Joseph|Joseph]]. ^5

[[people/Jacob|Jacob]]'s well was there.  [[people/YHVH|Jesus]] therefore, being tired from his journey, sat down by the well.  It was about the sixth hour{noon}. ^6

A woman of Samaria came to draw water.  [[people/YHVH|Jesus]] said to her, "Give me a drink." ^7

For his disciples had gone away into the city to buy food. ^8

The Samaritan woman therefore said to him, "How is it that you, being a Jew, ask for a drink from me, a Samaritan woman?" (For Jews have no dealings with Samaritans.) ^9

[[people/YHVH|Jesus]] answered her, "If you knew the gift of [[people/YHVH|God]], and who it is who says to you, 'Give me a drink,' you would have asked him, and he would have given you living water." ^10

The woman said to him, "Sir, you have nothing to draw with, and the well is deep.  From where then have you that living water? ^11

Are you greater than our father, [[people/Jacob|Jacob]], who gave us the well, and drank of it himself, as did his children, and his livestock?" ^12

[[people/YHVH|Jesus]] answered her, "Everyone who drinks of this water will thirst again, ^13

but whoever drinks of the water that I will give him will never thirst again; but the water that I will give him will become in him a well of water springing up to eternal life." ^14

The woman said to him, "Sir, give me this water, so that I don't get thirsty, neither come all the way here to draw." ^15

Jesus said to her, "Go, call your husband, and come here." ^16

The woman answered, "I have no husband."  [[people/YHVH|Jesus]] said to her, "You said well, 'I have no husband,' ^17

for you have had five husbands; and he whom you now have is not your husband.  This you have said truly." ^18

The woman said to him, "Sir, I perceive that you are a prophet. ^19

Our fathers worshiped in this mountain, and you Jews say that in Jerusalem is the place where people ought to worship." ^20

[[people/YHVH|Jesus]] said to her, "Woman, believe me, the hour comes, when neither in this mountain, nor in Jerusalem, will you worship the [[people/YHVH_2|Father]]. ^21

You worship that which you don't know.  We worship that which we know; for salvation is from the Jews. ^22

But the hour comes, and now is, when the true worshippers will worship the [[people/YHVH_2|Father]] in spirit and truth, for the Father seeks such to be his worshippers. ^23

[[people/YHVH|God]] is spirit, and those who worship him must worship in spirit and truth." ^24

The woman said to him, "I know that Messiah comes," (he who is called [[people/YHVH|Christ]]).  "When he has come, he will declare to us all things." ^25

[[people/YHVH|Jesus]] said to her, "I am he, the one who speaks to you." ^26

At this, his disciples came.  They marveled that he was speaking with a woman; yet no one said, "What are you looking for?" or, "Why do you speak with her?" ^27

So the woman left her water pot, and went away into the city, and said to the people, ^28

"Come, see a man who told me everything that I did. Can this be the [[people/YHVH|Christ]]?" ^29

They went out of the city, and were coming to him. ^30

In the meanwhile, the disciples urged him, saying, "[[people/YHVH|Rabbi]], eat." ^31

But he said to them, "I have food to eat that you don't know about." ^32

The disciples therefore said one to another, "Has anyone brought him something to eat?" ^33

[[people/YHVH|Jesus]] said to them, "My food is to do the will of him who sent me, and to accomplish his work. ^34

Don't you say, 'There are yet four months until the harvest?' Behold, I tell you, lift up your eyes, and look at the fields, that they are white for harvest already. ^35

He who reaps receives wages, and gathers fruit to eternal life; that both he who sows and he who reaps may rejoice together. ^36

For in this the saying is true, 'One sows, and another reaps.' ^37

I sent you to reap that for which you haven't labored. Others have labored, and you have entered into their labor." ^38

From that city many of the Samaritans believed in him because of the word of the woman, who testified, "He told me everything that I did." ^39

So when the Samaritans came to him, they begged him to stay with them.  He stayed there two days. ^40

Many more believed because of his word. ^41

They said to the woman, "Now we believe, not because of your speaking; for we have heard for ourselves, and know that this is indeed the Christ, the [[people/YHVH|Savior]] of the world." ^42

After the two days he went out from there and went into Galilee. ^43

For [[people/YHVH|Jesus]] himself testified that a prophet has no honor in his own country. ^44

So when he came into Galilee, the Galileans received him, having seen all the things that he did in Jerusalem at the feast, for they also went to the feast. ^45

Jesus came therefore again to Cana of Galilee, where he made the water into wine.  There was a certain nobleman whose son was sick at Capernaum. ^46

When he heard that [[people/YHVH|Jesus]] had come out of Judea into Galilee, he went to him, and begged him that he would come down and heal his son, for he was at the point of death. ^47

[[people/YHVH|Jesus]] therefore said to him, "Unless you see signs and wonders, you will in no way believe." ^48

The nobleman said to him, "Sir, come down before my child dies." ^49

[[people/YHVH|Jesus]] said to him, "Go your way.  Your son lives." The man believed the word that Jesus spoke to him, and he went his way. ^50

As he was now going down, his servants met him and reported, saying "Your child lives!" ^51

So he inquired of them the hour when he began to get better. They said therefore to him, "Yesterday at the seventh hour,{1:00 P. M.} the fever left him." ^52

So the father knew that it was at that hour in which [[people/YHVH|Jesus]] said to him, "Your son lives."  He believed, as did his whole house. ^53

This is again the second sign that [[people/YHVH|Jesus]] did, having come out of Judea into Galilee. ^54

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