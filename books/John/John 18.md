---
type: chapter
book: John 
book_id: 43 
chapter: 18
verses: 40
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
## Chapter 18
When [[people/YHVH|Jesus]] had spoken these words, he went out with his disciples over the brook Kidron, where was a garden, into which he and his disciples entered. ^1

Now [[people/Judas|Judas]], who betrayed him, also knew the place, for [[people/YHVH|Jesus]] often met there with his disciples. ^2

[[people/Judas|Judas]] then, having taken a detachment of soldiers and officers from the chief priests and the Pharisees, came there with lanterns, torches, and weapons. ^3

[[people/YHVH|Jesus]] therefore, knowing all the things that were happening to him, went forth, and said to them, "Who are you looking for?" ^4

They answered him, "[[people/YHVH|Jesus]] of Nazareth."  Jesus said to them, "I am he."  [[people/Judas|Judas]] also, who betrayed him, was standing with them. ^5

When therefore he said to them, "I am he," they went backward, and fell to the ground. ^6

Again therefore he asked them, "Who are you looking for?" They said, "[[people/YHVH|Jesus]] of Nazareth." ^7

[[people/YHVH|Jesus]] answered, "I told you that I am he.  If therefore you seek me, let these go their way," ^8

that the word might be fulfilled which he spoke, "Of those whom you have given me, I have lost none."{John 6:39} ^9

[[people/Simon|Simon Peter]] therefore, having a sword, drew it, and struck the high priest's servant, and cut off his right ear. The servant's name was [[people/Malchus|Malchus]]. ^10

[[people/YHVH|Jesus]] therefore said to [[people/Simon|Peter]], "Put the sword into its sheath. The cup which the [[people/YHVH_2|Father]] has given me, shall I not surely drink it?" ^11

So the detachment, the commanding officer, and the officers of the Jews, seized [[people/YHVH|Jesus]] and bound him, ^12

and led him to [[people/Annas|Annas]] first, for he was father-in-law to [[people/Caiaphas|Caiaphas]], who was high priest that year. ^13

Now it was [[people/Caiaphas|Caiaphas]] who advised the Jews that it was expedient that one man should perish for the people. ^14

[[people/Simon|Simon Peter]] followed [[people/YHVH|Jesus]], as did another disciple. Now that disciple was known to the high priest, and entered in with Jesus into the court of the high priest; ^15

but [[people/Simon|Peter]] was standing at the door outside.  So the other disciple, who was known to the high priest, went out and spoke to her who kept the door, and brought in Peter. ^16

Then the maid who kept the door said to [[people/Simon|Peter]], "Are you also one of this man's disciples?"  He said, "I am not." ^17

Now the servants and the officers were standing there, having made a fire of coals, for it was cold.  They were warming themselves. [[people/Simon|Peter]] was with them, standing and warming himself. ^18

The high priest therefore asked [[people/YHVH|Jesus]] about his disciples, and about his teaching. ^19

[[people/YHVH|Jesus]] answered him, "I spoke openly to the world.  I always taught in synagogues, and in the temple, where the Jews always meet. I said nothing in secret. ^20

Why do you ask me?  Ask those who have heard me what I said to them.  Behold, these know the things which I said." ^21

When he had said this, one of the officers standing by slapped [[people/YHVH|Jesus]] with his hand, saying, "Do you answer the high priest like that?" ^22

[[people/YHVH|Jesus]] answered him, "If I have spoken evil, testify of the evil; but if well, why do you beat me?" ^23

[[people/Annas|Annas]] sent him bound to [[people/Caiaphas|Caiaphas]], the high priest. ^24

Now [[people/Simon|Simon Peter]] was standing and warming himself.  They said therefore to him, "You aren't also one of his disciples, are you?" He denied it, and said, "I am not." ^25

One of the servants of the high priest, being a relative of him whose ear [[people/Simon|Peter]] had cut off, said, "Didn't I see you in the garden with him?" ^26

[[people/Simon|Peter]] therefore denied it again, and immediately the rooster crowed. ^27

They led [[people/YHVH|Jesus]] therefore from [[people/Caiaphas|Caiaphas]] into the Praetorium. It was early, and they themselves didn't enter into the Praetorium, that they might not be defiled, but might eat the Passover. ^28

[[people/Pilate|Pilate]] therefore went out to them, and said, "What accusation do you bring against this man?" ^29

They answered him, "If this man weren't an evildoer, we wouldn't have delivered him up to you." ^30

[[people/Pilate|Pilate]] therefore said to them, "Take him yourselves, and judge him according to your law."  Therefore the Jews said to him, "It is not lawful for us to put anyone to death," ^31

that the word of [[people/YHVH|Jesus]] might be fulfilled, which he spoke, signifying by what kind of death he should die. ^32

[[people/Pilate|Pilate]] therefore entered again into the Praetorium, called [[people/YHVH|Jesus]], and said to him, "Are you the [[people/YHVH|King of the Jews]]?" ^33

[[people/YHVH|Jesus]] answered him, "Do you say this by yourself, or did others tell you about me?" ^34

[[people/Pilate|Pilate]] answered, "I'm not a Jew, am I?  Your own nation and the chief priests delivered you to me.  What have you done?" ^35

[[people/YHVH|Jesus]] answered, "My Kingdom is not of this world. If my Kingdom were of this world, then my servants would fight, that I wouldn't be delivered to the Jews. But now my Kingdom is not from here." ^36

[[people/Pilate|Pilate]] therefore said to him, "Are you a king then?" [[people/YHVH|Jesus]] answered, "You say that I am a king.  For this reason I have been born, and for this reason I have come into the world, that I should testify to the truth. Everyone who is of the truth listens to my voice." ^37

[[people/Pilate|Pilate]] said to him, "What is truth?"  When he had said this, he went out again to the Jews, and said to them, "I find no basis for a charge against him. ^38

But you have a custom, that I should release someone to you at the Passover.  Therefore do you want me to release to you the [[people/YHVH|King of the Jews]]?" ^39

Then they all shouted again, saying, "Not this man, but [[people/Barabbas|Barabbas]]!"  Now Barabbas was a robber. ^40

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