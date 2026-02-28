---
type: chapter
book: Matthew 
book_id: 40 
chapter: 26
verses: 75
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
## Chapter 26
It happened, when [[people/YHVH|Jesus]] had finished all these words, that he said to his disciples, ^1

"You know that after two days the Passover is coming, and the [[people/YHVH|Son of Man]] will be delivered up to be crucified." ^2

Then the chief priests, the scribes, and the elders of the people were gathered together in the court of the high priest, who was called [[people/Caiaphas|Caiaphas]]. ^3

They took counsel together that they might take [[people/YHVH|Jesus]] by deceit, and kill him. ^4

But they said, "Not during the feast, lest a riot occur among the people." ^5

Now when [[people/YHVH|Jesus]] was in Bethany, in the house of [[people/Simon_4|Simon]] the leper, ^6

a woman came to him having an alabaster jar of very expensive ointment, and she poured it on his head as he sat at the table. ^7

But when his disciples saw this, they were indignant, saying, "Why this waste? ^8

For this ointment might have been sold for much, and given to the poor." ^9

However, knowing this, [[people/YHVH|Jesus]] said to them, "Why do you trouble the woman?  Because she has done a good work for me. ^10

For you always have the poor with you; but you don't always have me. ^11

For in pouring this ointment on my body, she did it to prepare me for burial. ^12

Most certainly I tell you, wherever this Good News is preached in the whole world, what this woman has done will also be spoken of as a memorial of her." ^13

Then one of the twelve, who was called [[people/Judas|Judas Iscariot]], went to the chief priests, ^14

and said, "What are you willing to give me, that I should deliver him to you?"  They weighed out for him thirty pieces of silver. ^15

From that time he sought opportunity to betray him. ^16

Now on the first day of unleavened bread, the disciples came to [[people/YHVH|Jesus]], saying to him, "Where do you want us to prepare for you to eat the Passover?" ^17

He said, "Go into the city to a certain person, and tell him, 'The [[people/YHVH|Teacher]] says, "My time is at hand.  I will keep the Passover at your house with my disciples."'" ^18

The disciples did as [[people/YHVH|Jesus]] commanded them, and they prepared the Passover. ^19

Now when evening had come, he was reclining at the table with the twelve disciples. ^20

As they were eating, he said, "Most certainly I tell you that one of you will betray me." ^21

They were exceedingly sorrowful, and each began to ask him, "It isn't me, is it, [[people/YHVH|Lord]]?" ^22

He answered, "He who dipped his hand with me in the dish, the same will betray me. ^23

The [[people/YHVH|Son of Man]] goes, even as it is written of him, but woe to that man through whom the Son of Man is betrayed! It would be better for that man if he had not been born." ^24

[[people/Judas|Judas]], who betrayed him, answered, "It isn't me, is it, [[people/YHVH|Rabbi]]?"  He said to him, "You said it." ^25

As they were eating, [[people/YHVH|Jesus]] took bread, gave thanks for{TR reads "blessed" instead of "gave thanks for"} it, and broke it. He gave to the disciples, and said, "Take, eat; this is my body." ^26

He took the cup, gave thanks, and gave to them, saying, "All of you drink it, ^27

for this is my blood of the new covenant, which is poured out for many for the remission of sins. ^28

But I tell you that I will not drink of this fruit of the vine from now on, until that day when I drink it anew with you in my [[people/YHVH_2|Father]]'s Kingdom." ^29

When they had sung a hymn, they went out to the Mount of Olives. ^30

Then [[people/YHVH|Jesus]] said to them, "All of you will be made to stumble because of me tonight, for it is written, 'I will strike the shepherd, and the sheep of the flock will be scattered.'{Zechariah 13:7} ^31

But after I am raised up, I will go before you into Galilee." ^32

But [[people/Simon|Peter]] answered him, "Even if all will be made to stumble because of you, I will never be made to stumble." ^33

Jesus said to him, "Most certainly I tell you that tonight, before the rooster crows, you will deny me three times." ^34

[[people/Simon|Peter]] said to him, "Even if I must die with you, I will not deny you."  All of the disciples also said likewise. ^35

Then [[people/YHVH|Jesus]] came with them to a place called Gethsemane, and said to his disciples, "Sit here, while I go there and pray." ^36

He took with him [[people/Simon|Peter]] and the two sons of [[people/Zebedee|Zebedee]], and began to be sorrowful and severely troubled. ^37

Then he said to them, "My soul is exceedingly sorrowful, even to death.  Stay here, and watch with me." ^38

He went forward a little, fell on his face, and prayed, saying, "My [[people/YHVH_2|Father]], if it is possible, let this cup pass away from me; nevertheless, not what I desire, but what you desire." ^39

He came to the disciples, and found them sleeping, and said to [[people/Simon|Peter]], "What, couldn't you watch with me for one hour? ^40

Watch and pray, that you don't enter into temptation. The spirit indeed is willing, but the flesh is weak." ^41

Again, a second time he went away, and prayed, saying, "My [[people/YHVH_2|Father]], if this cup can't pass away from me unless I drink it, your desire be done." ^42

He came again and found them sleeping, for their eyes were heavy. ^43

He left them again, went away, and prayed a third time, saying the same words. ^44

Then he came to his disciples, and said to them, "Sleep on now, and take your rest.  Behold, the hour is at hand, and the [[people/YHVH|Son of Man]] is betrayed into the hands of sinners. ^45

Arise, let's be going.  Behold, he who betrays me is at hand." ^46

While he was still speaking, behold, [[people/Judas|Judas]], one of the twelve, came, and with him a great multitude with swords and clubs, from the chief priest and elders of the people. ^47

Now he who betrayed him gave them a sign, saying, "Whoever I kiss, he is the one.  Seize him." ^48

Immediately he came to [[people/YHVH|Jesus]], and said, "Hail, [[people/YHVH|Rabbi]]!" and kissed him. ^49

[[people/YHVH|Jesus]] said to him, "Friend, why are you here?"  Then they came and laid hands on Jesus, and took him. ^50

Behold, one of those who were with [[people/YHVH|Jesus]] stretched out his hand, and drew his sword, and struck the servant of the high priest, and struck off his ear. ^51

Then [[people/YHVH|Jesus]] said to him, "Put your sword back into its place, for all those who take the sword will die by the sword. ^52

Or do you think that I couldn't ask my [[people/YHVH_2|Father]], and he would even now send me more than twelve legions of angels? ^53

How then would the Scriptures be fulfilled that it must be so?" ^54

In that hour [[people/YHVH|Jesus]] said to the multitudes, "Have you come out as against a robber with swords and clubs to seize me? I sat daily in the temple teaching, and you didn't arrest me. ^55

But all this has happened, that the Scriptures of the prophets might be fulfilled."  Then all the disciples left him, and fled. ^56

Those who had taken [[people/YHVH|Jesus]] led him away to [[people/Caiaphas|Caiaphas]] the high priest, where the scribes and the elders were gathered together. ^57

But [[people/Simon|Peter]] followed him from a distance, to the court of the high priest, and entered in and sat with the officers, to see the end. ^58

Now the chief priests, the elders, and the whole council sought false testimony against [[people/YHVH|Jesus]], that they might put him to death; ^59

and they found none.  Even though many false witnesses came forward, they found none.  But at last two false witnesses came forward, ^60

and said, "This man said, 'I am able to destroy the temple of [[people/YHVH|God]], and to build it in three days.'" ^61

The high priest stood up, and said to him, "Have you no answer? What is this that these testify against you?" ^62

But [[people/YHVH|Jesus]] held his peace.  The high priest answered him, "I adjure you by the living God, that you tell us whether you are the [[people/YHVH|Christ]], the [[people/YHVH|Son of God]]." ^63

[[people/YHVH|Jesus]] said to him, "You have said it.  Nevertheless, I tell you, after this you will see the [[people/YHVH|Son of Man]] sitting at the right hand of Power, and coming on the clouds of the sky." ^64

Then the high priest tore his clothing, saying, "He has spoken blasphemy!  Why do we need any more witnesses? Behold, now you have heard his blasphemy. ^65

What do you think?"  They answered, "He is worthy of death!" ^66

Then they spit in his face and beat him with their fists, and some slapped him, ^67

saying, "Prophesy to us, you [[people/YHVH|Christ]]!  Who hit you?" ^68

Now [[people/Simon|Peter]] was sitting outside in the court, and a maid came to him, saying, "You were also with Jesus, the Galilean!" ^69

But he denied it before them all, saying, "I don't know what you are talking about." ^70

When he had gone out onto the porch, someone else saw him, and said to those who were there, "This man also was with [[people/YHVH|Jesus of Nazareth]]." ^71

Again he denied it with an oath, "I don't know the man." ^72

After a little while those who stood by came and said to [[people/Simon|Peter]], "Surely you are also one of them, for your speech makes you known." ^73

Then he began to curse and to swear, "I don't know the man!" Immediately the rooster crowed. ^74

[[people/Simon|Peter]] remembered the word which [[people/YHVH|Jesus]] had said to him, "Before the rooster crows, you will deny me three times." He went out and wept bitterly. ^75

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