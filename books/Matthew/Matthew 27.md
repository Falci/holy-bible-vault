---
type: chapter
book: Matthew 
book_id: 40 
chapter: 27
verses: 66
---
# Matthew 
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
## Chapter 27
Now when morning had come, all the chief priests and the elders of the people took counsel against [[people/YHVH|Jesus]] to put him to death: ^1

and they bound him, and led him away, and delivered him up to Pontius Pilate, the governor. ^2

Then [[people/Judas|Judas]], who betrayed him, when he saw that Jesus was condemned, felt remorse, and brought back the thirty pieces of silver to the chief priests and elders, ^3

saying, "I have sinned in that I betrayed innocent blood." But they said, "What is that to us?  You see to it." ^4

He threw down the pieces of silver in the sanctuary, and departed. He went away and hanged himself. ^5

The chief priests took the pieces of silver, and said, "It's not lawful to put them into the treasury, since it is the price of blood." ^6

They took counsel, and bought the potter's field with them, to bury strangers in. ^7

Therefore that field was called "The Field of Blood" to this day. ^8

Then that which was spoken through [[people/Jeremiah_6|Jeremiah]]{some manuscripts omit "Jeremaiah"} the prophet was fulfilled, saying, "They took the thirty pieces of silver, the price of him upon whom a price had been set, whom some of the children of [[people/Jacob|Israel]] priced, ^9

and they gave them for the potter's field, as the Lord commanded me."{Zechariah 11:12-13; Jeremiah 19:1-13; 32:6-9} ^10

Now [[people/YHVH|Jesus]] stood before the governor:  and the governor asked him, saying, "Are you the [[people/YHVH|King of the Jews]]?"  Jesus said to him, "So you say." ^11

When he was accused by the chief priests and elders, he answered nothing. ^12

Then [[people/Pilate|Pilate]] said to him, "Don't you hear how many things they testify against you?" ^13

He gave him no answer, not even one word, so that the governor marveled greatly. ^14

Now at the feast the governor was accustomed to release to the multitude one prisoner, whom they desired. ^15

They had then a notable prisoner, called [[people/Barabbas|Barabbas]]. ^16

When therefore they were gathered together, [[people/Pilate|Pilate]] said to them, "Whom do you want me to release to you?  [[people/Barabbas|Barabbas]], or [[people/YHVH|Jesus]], who is called [[people/YHVH|Christ]]?" ^17

For he knew that because of envy they had delivered him up. ^18

While he was sitting on the judgment seat, his wife sent to him, saying, "Have nothing to do with that righteous man, for I have suffered many things this day in a dream because of him." ^19

Now the chief priests and the elders persuaded the multitudes to ask for [[people/Barabbas|Barabbas]], and destroy [[people/YHVH|Jesus]]. ^20

But the governor answered them, "Which of the two do you want me to release to you?"  They said, "[[people/Barabbas|Barabbas]]!" ^21

[[people/Pilate|Pilate]] said to them, "What then shall I do to [[people/YHVH|Jesus]], who is called [[people/YHVH|Christ]]?"  They all said to him, "Let him be crucified!" ^22

But the governor said, "Why?  What evil has he done?" But they cried out exceedingly, saying, "Let him be crucified!" ^23

So when [[people/Pilate|Pilate]] saw that nothing was being gained, but rather that a disturbance was starting, he took water, and washed his hands before the multitude, saying, "I am innocent of the blood of this righteous person. You see to it." ^24

All the people answered, "May his blood be on us, and on our children!" ^25

Then he released to them [[people/Barabbas|Barabbas]], but [[people/YHVH|Jesus]] he flogged and delivered to be crucified. ^26

Then the governor's soldiers took [[people/YHVH|Jesus]] into the Praetorium, and gathered the whole garrison together against him. ^27

They stripped him, and put a scarlet robe on him. ^28

They braided a crown of thorns and put it on his head, and a reed in his right hand; and they kneeled down before him, and mocked him, saying, "Hail, [[people/YHVH|King of the Jews]]!" ^29

They spat on him, and took the reed and struck him on the head. ^30

When they had mocked him, they took the robe off of him, and put his clothes on him, and led him away to crucify him. ^31

As they came out, they found a man of Cyrene, [[people/Simon_5|Simon]] by name, and they compelled him to go with them, that he might carry his cross. ^32

They came to a place called "Golgotha," that is to say, "The place of a skull." ^33

They gave him sour wine to drink mixed with gall. When he had tasted it, he would not drink. ^34

When they had crucified him, they divided his clothing among them, casting lots,{TR adds "that it might be fulfilled which was spoken by the prophet:  'They divided my garments among them, and for my clothing they cast lots;'" [see Psalm 22:18 and John 19:24]} ^35

and they sat and watched him there. ^36

They set up over his head the accusation against him written, "THIS IS JESUS, THE KING OF THE JEWS." ^37

Then there were two robbers crucified with him, one on his right hand and one on the left. ^38

Those who passed by blasphemed him, wagging their heads, ^39

and saying, "You who destroy the temple, and build it in three days, save yourself!  If you are the [[people/YHVH|Son of God]], come down from the cross!" ^40

Likewise the chief priests also mocking, with the scribes, the Pharisees,{TR omits "the Pharisees"} and the elders, said, ^41

"He saved others, but he can't save himself.  If he is the [[people/YHVH|King of Israel]], let him come down from the cross now, and we will believe in him. ^42

He trusts in [[people/YHVH|God]].  Let God deliver him now, if he wants him; for he said, 'I am the [[people/YHVH|Son of God]].'" ^43

The robbers also who were crucified with him cast on him the same reproach. ^44

Now from the sixth hour{noon} there was darkness over all the land until the ninth hour.{3:00 P. M.} ^45

About the ninth hour [[people/YHVH|Jesus]] cried with a loud voice, saying, "Eli, Eli, lima{TR reads "lama" instead of "lima"} sabachthani?" That is, "My [[people/YHVH|God]], my God, why have you forsaken me?"{Psalm 22:1} ^46

Some of them who stood there, when they heard it, said, "This man is calling [[people/Elijah|Elijah]]." ^47

Immediately one of them ran, and took a sponge, and filled it with vinegar, and put it on a reed, and gave him a drink. ^48

The rest said, "Let him be.  Let's see whether [[people/Elijah|Elijah]] comes to save him." ^49

[[people/YHVH|Jesus]] cried again with a loud voice, and yielded up his spirit. ^50

Behold, the veil of the temple was torn in two from the top to the bottom.  The earth quaked and the rocks were split. ^51

The tombs were opened, and many bodies of the saints who had fallen asleep were raised; ^52

and coming out of the tombs after his resurrection, they entered into the holy city and appeared to many. ^53

Now the centurion, and those who were with him watching [[people/YHVH|Jesus]], when they saw the earthquake, and the things that were done, feared exceedingly, saying, "Truly this was the [[people/YHVH|Son of God]]." ^54

Many women were there watching from afar, who had followed [[people/YHVH|Jesus]] from Galilee, serving him. ^55

Among them were [[people/Mary|Mary]] Magdalene, Mary the mother of [[people/James_3|James]] and Joses, and the mother of the sons of [[people/Zebedee|Zebedee]]. ^56

When evening had come, a rich man from Arimathaea, named [[people/Joseph_8|Joseph]], who himself was also [[people/YHVH|Jesus]]' disciple came. ^57

This man went to [[people/Pilate|Pilate]], and asked for [[people/YHVH|Jesus]]' body.  Then Pilate commanded the body to be given up. ^58

[[people/Joseph_8|Joseph]] took the body, and wrapped it in a clean linen cloth, ^59

and laid it in his own new tomb, which he had hewn out in the rock, and he rolled a great stone to the door of the tomb, and departed. ^60

[[people/Mary|Mary]] Magdalene was there, and the other Mary, sitting opposite the tomb. ^61

Now on the next day, which was the day after the Preparation Day, the chief priests and the Pharisees were gathered together to [[people/Pilate|Pilate]], ^62

saying, "Sir, we remember what that deceiver said while he was still alive:  'After three days I will rise again.' ^63

Command therefore that the tomb be made secure until the third day, lest perhaps his disciples come at night and steal him away, and tell the people, 'He is risen from the dead;' and the last deception will be worse than the first." ^64

[[people/Pilate|Pilate]] said to them, "You have a guard.  Go, make it as secure as you can." ^65

So they went with the guard and made the tomb secure, sealing the stone. ^66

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