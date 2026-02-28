---
type: chapter
book: John 
book_id: 43 
chapter: 19
verses: 42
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
## Chapter 19
So [[people/Pilate|Pilate]] then took [[people/YHVH|Jesus]], and flogged him. ^1

The soldiers twisted thorns into a crown, and put it on his head, and dressed him in a purple garment. ^2

They kept saying, "Hail, [[people/YHVH|King of the Jews]]!" and they kept slapping him. ^3

Then [[people/Pilate|Pilate]] went out again, and said to them, "Behold, I bring him out to you, that you may know that I find no basis for a charge against him." ^4

[[people/YHVH|Jesus]] therefore came out, wearing the crown of thorns and the purple garment.  Pilate said to them, "Behold, the man!" ^5

When therefore the chief priests and the officers saw him, they shouted, saying, "Crucify!  Crucify!"  [[people/Pilate|Pilate]] said to them, "Take him yourselves, and crucify him, for I find no basis for a charge against him." ^6

The Jews answered him, "We have a law, and by our law he ought to die, because he made himself the [[people/YHVH|Son of God]]." ^7

When therefore [[people/Pilate|Pilate]] heard this saying, he was more afraid. ^8

He entered into the Praetorium again, and said to [[people/YHVH|Jesus]], "Where are you from?"  But Jesus gave him no answer. ^9

[[people/Pilate|Pilate]] therefore said to him, "Aren't you speaking to me? Don't you know that I have power to release you, and have power to crucify you?" ^10

[[people/YHVH|Jesus]] answered, "You would have no power at all against me, unless it were given to you from above.  Therefore he who delivered me to you has greater sin." ^11

At this, [[people/Pilate|Pilate]] was seeking to release him, but the Jews cried out, saying, "If you release this man, you aren't [[people/Caesar|Caesar]]'s friend! Everyone who makes himself a king speaks against Caesar!" ^12

When [[people/Pilate|Pilate]] therefore heard these words, he brought [[people/YHVH|Jesus]] out, and sat down on the judgment seat at a place called "The Pavement," but in Hebrew, "Gabbatha." ^13

Now it was the Preparation Day of the Passover, at about the sixth hour.{noon} He said to the Jews, "Behold, your [[people/YHVH|King]]!" ^14

They cried out, "Away with him!  Away with him!  Crucify him!" [[people/Pilate|Pilate]] said to them, "Shall I crucify your [[people/YHVH|King]]?"  The chief priests answered, "We have no king but [[people/Caesar|Caesar]]!" ^15

So then he delivered him to them to be crucified. So they took Jesus and led him away. ^16

He went out, bearing his cross, to the place called "The Place of a Skull," which is called in Hebrew, "Golgotha," ^17

where they crucified him, and with him two others, on either side one, and [[people/YHVH|Jesus]] in the middle. ^18

[[people/Pilate|Pilate]] wrote a title also, and put it on the cross. There was written, "JESUS OF NAZARETH, THE KING OF THE JEWS." ^19

Therefore many of the Jews read this title, for the place where [[people/YHVH|Jesus]] was crucified was near the city; and it was written in Hebrew, in Latin, and in Greek. ^20

The chief priests of the Jews therefore said to [[people/Pilate|Pilate]], "Don't write, 'The [[people/YHVH|King of the Jews]],' but, 'he said, I am King of the Jews.'" ^21

[[people/Pilate|Pilate]] answered, "What I have written, I have written." ^22

Then the soldiers, when they had crucified [[people/YHVH|Jesus]], took his garments and made four parts, to every soldier a part; and also the coat. Now the coat was without seam, woven from the top throughout. ^23

Then they said to one another, "Let's not tear it, but cast lots for it to decide whose it will be," that the Scripture might be fulfilled, which says, "They parted my garments among them. For my cloak they cast lots."{Psalm 22:18} Therefore the soldiers did these things. ^24

But there were standing by the cross of [[people/YHVH|Jesus]] his mother, and his mother's sister, [[people/Mary_4|Mary]] the wife of [[people/Clopas|Clopas]], and [[people/Mary_2|Mary Magdalene]]. ^25

Therefore when [[people/YHVH|Jesus]] saw his mother, and the disciple whom he loved standing there, he said to his mother, "Woman, behold your son!" ^26

Then he said to the disciple, "Behold, your mother!" From that hour, the disciple took her to his own home. ^27

After this, [[people/YHVH|Jesus]], seeing{NU, TR read "knowing" instead of "seeing"} that all things were now finished, that the Scripture might be fulfilled, said, "I am thirsty." ^28

Now a vessel full of vinegar was set there; so they put a sponge full of the vinegar on hyssop, and held it at his mouth. ^29

When [[people/YHVH|Jesus]] therefore had received the vinegar, he said, "It is finished."  He bowed his head, and gave up his spirit. ^30

Therefore the Jews, because it was the Preparation Day, so that the bodies wouldn't remain on the cross on the Sabbath (for that Sabbath was a special one), asked of [[people/Pilate|Pilate]] that their legs might be broken, and that they might be taken away. ^31

Therefore the soldiers came, and broke the legs of the first, and of the other who was crucified with him; ^32

but when they came to [[people/YHVH|Jesus]], and saw that he was already dead, they didn't break his legs. ^33

However one of the soldiers pierced his side with a spear, and immediately blood and water came out. ^34

He who has seen has testified, and his testimony is true. He knows that he tells the truth, that you may believe. ^35

For these things happened, that the Scripture might be fulfilled, "A bone of him will not be broken."{Exodus 12:46; Numbers 9:12; Psalm 34:20} ^36

Again another Scripture says, "They will look on him whom they pierced."{Zechariah 12:10} ^37

After these things, [[people/Joseph_8|Joseph]] of Arimathaea, being a disciple of [[people/YHVH|Jesus]], but secretly for fear of the Jews, asked of [[people/Pilate|Pilate]] that he might take away Jesus' body.  Pilate gave him permission. He came therefore and took away his body. ^38

[[people/Nicodemus|Nicodemus]], who at first came to Jesus by night, also came bringing a mixture of myrrh and aloes, about a hundred pounds.{100 Roman pounds of 12 ounces each, or about 72 pounds, or 33 Kilograms.} ^39

So they took [[people/YHVH|Jesus]]' body, and bound it in linen cloths with the spices, as the custom of the Jews is to bury. ^40

Now in the place where he was crucified there was a garden. In the garden was a new tomb in which no man had ever yet been laid. ^41

Then because of the Jews' Preparation Day (for the tomb was near at hand) they laid [[people/YHVH|Jesus]] there. ^42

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