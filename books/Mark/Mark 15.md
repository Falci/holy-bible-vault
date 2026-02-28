---
type: chapter
book: Mark 
book_id: 41 
chapter: 15
verses: 47
---
# Mark 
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
## Chapter 15
Immediately in the morning the chief priests, with the elders and scribes, and the whole council, held a consultation, and bound [[people/YHVH|Jesus]], and carried him away, and delivered him up to [[people/Pilate|Pilate]]. ^1

[[people/Pilate|Pilate]] asked him, "Are you the [[people/YHVH|King of the Jews]]?"  He answered, "So you say." ^2

The chief priests accused him of many things. ^3

[[people/Pilate|Pilate]] again asked him, "Have you no answer?  See how many things they testify against you!" ^4

But [[people/YHVH|Jesus]] made no further answer, so that [[people/Pilate|Pilate]] marveled. ^5

Now at the feast he used to release to them one prisoner, whom they asked of him. ^6

There was one called [[people/Barabbas|Barabbas]], bound with those who had made insurrection, men who in the insurrection had committed murder. ^7

The multitude, crying aloud, began to ask him to do as he always did for them. ^8

[[people/Pilate|Pilate]] answered them, saying, "Do you want me to release to you the [[people/YHVH|King of the Jews]]?" ^9

For he perceived that for envy the chief priests had delivered him up. ^10

But the chief priests stirred up the multitude, that he should release [[people/Barabbas|Barabbas]] to them instead. ^11

[[people/Pilate|Pilate]] again asked them, "What then should I do to him whom you call the [[people/YHVH|King of the Jews]]?" ^12

They cried out again, "Crucify him!" ^13

[[people/Pilate|Pilate]] said to them, "Why, what evil has he done?" But they cried out exceedingly, "Crucify him!" ^14

[[people/Pilate|Pilate]], wishing to please the multitude, released [[people/Barabbas|Barabbas]] to them, and handed over [[people/YHVH|Jesus]], when he had flogged him, to be crucified. ^15

The soldiers led him away within the court, which is the Praetorium; and they called together the whole cohort. ^16

They clothed him with purple, and weaving a crown of thorns, they put it on him. ^17

They began to salute him, "Hail, [[people/YHVH|King of the Jews]]!" ^18

They struck his head with a reed, and spat on him, and bowing their knees, did homage to him. ^19

When they had mocked him, they took the purple off of him, and put his own garments on him.  They led him out to crucify him. ^20

They compelled one passing by, coming from the country, [[people/Simon_5|Simon]] of Cyrene, the father of [[people/Alexander|Alexander]] and [[people/Rufus|Rufus]], to go with them, that he might bear his cross. ^21

They brought him to the place called Golgotha, which is, being interpreted, "The place of a skull." ^22

They offered him wine mixed with myrrh to drink, but he didn't take it. ^23

Crucifying him, they parted his garments among them, casting lots on them, what each should take. ^24

It was the third hour,{9:00 A. M.} and they crucified him. ^25

The superscription of his accusation was written over him, "THE KING OF THE JEWS." ^26

With him they crucified two robbers; one on his right hand, and one on his left. ^27

The Scripture was fulfilled, which says, "He was numbered with transgressors." ^28

Those who passed by blasphemed him, wagging their heads, and saying, "Ha!  You who destroy the temple, and build it in three days, ^29

save yourself, and come down from the cross!" ^30

Likewise, also the chief priests mocking among themselves with the scribes said, "He saved others.  He can't save himself. ^31

Let the [[people/YHVH|Christ]], the [[people/YHVH|King of Israel]], now come down from the cross, that we may see and believe him.{TR omits "him"}" Those who were crucified with him insulted him. ^32

When the sixth hour{or, noon} had come, there was darkness over the whole land until the ninth hour.{3:00 PM} ^33

At the ninth hour [[people/YHVH|Jesus]] cried with a loud voice, saying, "Eloi, Eloi, lama sabachthani?" which is, being interpreted, "My [[people/YHVH|God]], my [[people/YHVH|God]], why have you forsaken me?"{Psalm 22:1} ^34

Some of those who stood by, when they heard it, said, "Behold, he is calling [[people/Elijah|Elijah]]." ^35

One ran, and filling a sponge full of vinegar, put it on a reed, and gave it to him to drink, saying, "Let him be. Let's see whether [[people/Elijah|Elijah]] comes to take him down." ^36

[[people/YHVH|Jesus]] cried out with a loud voice, and gave up the spirit. ^37

The veil of the temple was torn in two from the top to the bottom. ^38

When the centurion, who stood by opposite him, saw that he cried out like this and breathed his last, he said, "Truly this man was the [[people/YHVH|Son of God]]!" ^39

There were also women watching from afar, among whom were both [[people/Mary|Mary]] Magdalene, and Mary the mother of James the less and of [[people/Joseph_7|Joses]], and [[people/Salome|Salome]]; ^40

who, when he was in Galilee, followed him, and served him; and many other women who came up with him to Jerusalem. ^41

When evening had now come, because it was the Preparation Day, that is, the day before the Sabbath, ^42

[[people/Joseph_8|Joseph]] of Arimathaea, a prominent council member who also himself was looking for the Kingdom of [[people/YHVH|God]], came.  He boldly went in to [[people/Pilate|Pilate]], and asked for [[people/YHVH|Jesus]]' body. ^43

[[people/Pilate|Pilate]] marveled if he were already dead; and summoning the centurion, he asked him whether he had been dead long. ^44

When he found out from the centurion, he granted the body to [[people/Joseph_8|Joseph]]. ^45

He bought a linen cloth, and taking him down, wound him in the linen cloth, and laid him in a tomb which had been cut out of a rock. He rolled a stone against the door of the tomb. ^46

[[people/Mary|Mary]] Magdalene and Mary, the mother of [[people/Joseph_7|Joses]], saw where he was laid. ^47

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