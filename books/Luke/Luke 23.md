---
type: chapter
book: Luke 
book_id: 42 
chapter: 23
verses: 56
---
# Luke 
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
## Chapter 23
The whole company of them rose up and brought him before [[people/Pilate|Pilate]]. ^1

They began to accuse him, saying, "We found this man perverting the nation, forbidding paying taxes to [[people/Caesar|Caesar]], and saying that he himself is [[people/YHVH|Christ]], a king." ^2

[[people/Pilate|Pilate]] asked him, "Are you the [[people/YHVH|King of the Jews]]?"  He answered him, "So you say." ^3

[[people/Pilate|Pilate]] said to the chief priests and the multitudes, "I find no basis for a charge against this man." ^4

But they insisted, saying, "He stirs up the people, teaching throughout all Judea, beginning from Galilee even to this place." ^5

But when [[people/Pilate|Pilate]] heard Galilee mentioned, he asked if the man was a Galilean. ^6

When he found out that he was in [[people/Herod_2|Herod]]'s jurisdiction, he sent him to Herod, who was also in Jerusalem during those days. ^7

Now when [[people/Herod_2|Herod]] saw [[people/YHVH|Jesus]], he was exceedingly glad, for he had wanted to see him for a long time, because he had heard many things about him.  He hoped to see some miracle done by him. ^8

He questioned him with many words, but he gave no answers. ^9

The chief priests and the scribes stood, vehemently accusing him. ^10

[[people/Herod_2|Herod]] with his soldiers humiliated him and mocked him. Dressing him in luxurious clothing, they sent him back to [[people/Pilate|Pilate]]. ^11

[[people/Herod_2|Herod]] and [[people/Pilate|Pilate]] became friends with each other that very day, for before that they were enemies with each other. ^12

[[people/Pilate|Pilate]] called together the chief priests and the rulers and the people, ^13

and said to them, "You brought this man to me as one that perverts the people, and see, I have examined him before you, and found no basis for a charge against this man concerning those things of which you accuse him. ^14

Neither has [[people/Herod_2|Herod]], for I sent you to him, and see, nothing worthy of death has been done by him. ^15

I will therefore chastise him and release him." ^16

Now he had to release one prisoner to them at the feast. ^17

But they all cried out together, saying, "Away with this man! Release to us [[people/Barabbas|Barabbas]]!"-- ^18

one who was thrown into prison for a certain revolt in the city, and for murder. ^19

Then [[people/Pilate|Pilate]] spoke to them again, wanting to release [[people/YHVH|Jesus]], ^20

but they shouted, saying, "Crucify!  Crucify him!" ^21

He said to them the third time, "Why?  What evil has this man done? I have found no capital crime in him.  I will therefore chastise him and release him." ^22

But they were urgent with loud voices, asking that he might be crucified.  Their voices and the voices of the chief priests prevailed. ^23

[[people/Pilate|Pilate]] decreed that what they asked for should be done. ^24

He released him who had been thrown into prison for insurrection and murder, for whom they asked, but he delivered [[people/YHVH|Jesus]] up to their will. ^25

When they led him away, they grabbed one [[people/Simon_5|Simon]] of Cyrene, coming from the country, and laid on him the cross, to carry it after Jesus. ^26

A great multitude of the people followed him, including women who also mourned and lamented him. ^27

But [[people/YHVH|Jesus]], turning to them, said, "Daughters of Jerusalem, don't weep for me, but weep for yourselves and for your children. ^28

For behold, the days are coming in which they will say, 'Blessed are the barren, the wombs that never bore, and the breasts that never nursed.' ^29

Then they will begin to tell the mountains, 'Fall on us!' and tell the hills, 'Cover us.'{Hosea 10:8} ^30

For if they do these things in the green tree, what will be done in the dry?" ^31

There were also others, two criminals, led with him to be put to death. ^32

When they came to the place that is called The Skull, they crucified him there with the criminals, one on the right and the other on the left. ^33

[[people/YHVH|Jesus]] said, "[[people/YHVH_2|Father]], forgive them, for they don't know what they are doing."  Dividing his garments among them, they cast lots. ^34

The people stood watching.  The rulers with them also scoffed at him, saying, "He saved others.  Let him save himself, if this is the [[people/YHVH|Christ]] of [[people/YHVH|God]], his chosen one!" ^35

The soldiers also mocked him, coming to him and offering him vinegar, ^36

and saying, "If you are the [[people/YHVH|King of the Jews]], save yourself!" ^37

An inscription was also written over him in letters of Greek, Latin, and Hebrew:  "THIS IS THE KING OF THE JEWS." ^38

One of the criminals who was hanged insulted him, saying, "If you are the [[people/YHVH|Christ]], save yourself and us!" ^39

But the other answered, and rebuking him said, "Don't you even fear [[people/YHVH|God]], seeing you are under the same condemnation? ^40

And we indeed justly, for we receive the due reward for our deeds, but this man has done nothing wrong." ^41

He said to [[people/YHVH|Jesus]], "Lord, remember me when you come into your Kingdom." ^42

Jesus said to him, "Assuredly I tell you, today you will be with me in Paradise." ^43

It was now about the sixth hour{Time was counted from sunrise, so the sixth hour was about noon.}, and darkness came over the whole land until the ninth hour.{3:00 PM} ^44

The sun was darkened, and the veil of the temple was torn in two. ^45

[[people/YHVH|Jesus]], crying with a loud voice, said, "[[people/YHVH_2|Father]], into your hands I commit my spirit!"  Having said this, he breathed his last. ^46

When the centurion saw what was done, he glorified [[people/YHVH|God]], saying, "Certainly this was a righteous man." ^47

All the multitudes that came together to see this, when they saw the things that were done, returned home beating their breasts. ^48

All his acquaintances, and the women who followed with him from Galilee, stood at a distance, watching these things. ^49

Behold, a man named [[people/Joseph_8|Joseph]], who was a member of the council, a good and righteous man ^50

(he had not consented to their counsel and deed), from Arimathaea, a city of the Jews, who was also waiting for the Kingdom of [[people/YHVH|God]]: ^51

this man went to [[people/Pilate|Pilate]], and asked for [[people/YHVH|Jesus]]' body. ^52

He took it down, and wrapped it in a linen cloth, and laid him in a tomb that was cut in stone, where no one had ever been laid. ^53

It was the day of the Preparation, and the Sabbath was drawing near. ^54

The women, who had come with him out of Galilee, followed after, and saw the tomb, and how his body was laid. ^55

They returned, and prepared spices and ointments. On the Sabbath they rested according to the commandment. ^56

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