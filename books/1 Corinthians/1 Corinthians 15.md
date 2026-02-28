---
type: chapter
book: 1 Corinthians 
book_id: 46 
chapter: 15
verses: 58
---
# 1 Corinthians 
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
Now I declare to you, brothers, the Good News which I preached to you, which also you received, in which you also stand, ^1

by which also you are saved, if you hold firmly the word which I preached to you--unless you believed in vain. ^2

For I delivered to you first of all that which I also received: that [[people/YHVH|Christ]] died for our sins according to the Scriptures, ^3

that he was buried, that he was raised on the third day according to the Scriptures, ^4

and that he appeared to [[people/Simon|Cephas]], then to the twelve. ^5

Then he appeared to over five hundred brothers at once, most of whom remain until now, but some have also fallen asleep. ^6

Then he appeared to [[people/James|James]], then to all the apostles, ^7

and last of all, as to the child born at the wrong time, he appeared to me also. ^8

For I am the least of the apostles, who is not worthy to be called an apostle, because I persecuted the assembly of [[people/YHVH|God]]. ^9

But by the grace of [[people/YHVH|God]] I am what I am.  His grace which was bestowed on me was not futile, but I worked more than all of them; yet not I, but the grace of God which was with me. ^10

Whether then it is I or they, so we preach, and so you believed. ^11

Now if [[people/YHVH|Christ]] is preached, that he has been raised from the dead, how do some among you say that there is no resurrection of the dead? ^12

But if there is no resurrection of the dead, neither has [[people/YHVH|Christ]] been raised. ^13

If [[people/YHVH|Christ]] has not been raised, then our preaching is in vain, and your faith also is in vain. ^14

Yes, we are found false witnesses of [[people/YHVH|God]], because we testified about God that he raised up [[people/YHVH|Christ]], whom he didn't raise up, if it is so that the dead are not raised. ^15

For if the dead aren't raised, neither has [[people/YHVH|Christ]] been raised. ^16

If [[people/YHVH|Christ]] has not been raised, your faith is vain; you are still in your sins. ^17

Then they also who are fallen asleep in [[people/YHVH|Christ]] have perished. ^18

If we have only hoped in [[people/YHVH|Christ]] in this life, we are of all men most pitiable. ^19

But now [[people/YHVH|Christ]] has been raised from the dead.  He became the first fruits of those who are asleep. ^20

For since death came by man, the resurrection of the dead also came by man. ^21

For as in [[people/Adam|Adam]] all die, so also in [[people/YHVH|Christ]] all will be made alive. ^22

But each in his own order:  [[people/YHVH|Christ]] the first fruits, then those who are Christ's, at his coming. ^23

Then the end comes, when he will deliver up the Kingdom to [[people/YHVH_2|God]], even the [[people/YHVH_2|Father]]; when he will have abolished all rule and all authority and power. ^24

For he must reign until he has put all his enemies under his feet. ^25

The last enemy that will be abolished is death. ^26

For, "He put all things in subjection under his feet."{Psalm 8:6} But when he says, "All things are put in subjection," it is evident that he is excepted who subjected all things to him. ^27

When all things have been subjected to him, then the [[people/YHVH|Son]] will also himself be subjected to him who subjected all things to him, that [[people/YHVH_2|God]] may be all in all. ^28

Or else what will they do who are baptized for the dead? If the dead aren't raised at all, why then are they baptized for the dead? ^29

Why do we also stand in jeopardy every hour? ^30

I affirm, by the boasting in you which I have in [[people/YHVH|Christ Jesus]] our [[people/YHVH|Lord]], I die daily. ^31

If I fought with animals at Ephesus for human purposes, what does it profit me?  If the dead are not raised, then "let us eat and drink, for tomorrow we die."{Isaiah 22:13} ^32

Don't be deceived!  "Evil companionships corrupt good morals." ^33

Wake up righteously, and don't sin, for some have no knowledge of [[people/YHVH|God]].  I say this to your shame. ^34

But someone will say, "How are the dead raised?" and, "With what kind of body do they come?" ^35

You foolish one, that which you yourself sow is not made alive unless it dies. ^36

That which you sow, you don't sow the body that will be, but a bare grain, maybe of wheat, or of some other kind. ^37

But [[people/YHVH|God]] gives it a body even as it pleased him, and to each seed a body of its own. ^38

All flesh is not the same flesh, but there is one flesh of men, another flesh of animals, another of fish, and another of birds. ^39

There are also celestial bodies, and terrestrial bodies; but the glory of the celestial differs from that of the terrestrial. ^40

There is one glory of the sun, another glory of the moon, and another glory of the stars; for one star differs from another star in glory. ^41

So also is the resurrection of the dead.  It is sown in corruption; it is raised in incorruption. ^42

It is sown in dishonor; it is raised in glory.  It is sown in weakness; it is raised in power. ^43

It is sown a natural body; it is raised a spiritual body. There is a natural body and there is also a spiritual body. ^44

So also it is written, "The first man, [[people/Adam|Adam]], became a living soul."{Genesis 2:7} The last Adam became a life-giving spirit. ^45

However that which is spiritual isn't first, but that which is natural, then that which is spiritual. ^46

The first man is of the earth, made of dust.  The second man is the Lord from heaven. ^47

As is the one made of dust, such are those who are also made of dust; and as is the heavenly, such are they also that are heavenly. ^48

As we have borne the image of those made of dust, let's{NU, TR read "we will" instead of "let's"} also bear the image of the heavenly. ^49

Now I say this, brothers,{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} that flesh and blood can't inherit the Kingdom of [[people/YHVH|God]]; neither does corruption inherit incorruption. ^50

Behold, I tell you a mystery.  We will not all sleep, but we will all be changed, ^51

in a moment, in the twinkling of an eye, at the last trumpet. For the trumpet will sound, and the dead will be raised incorruptible, and we will be changed. ^52

For this corruptible must put on incorruption, and this mortal must put on immortality. ^53

But when this corruptible will have put on incorruption, and this mortal will have put on immortality, then what is written will happen:  "Death is swallowed up in victory."{Isaiah 25:8} ^54

"Death, where is your sting?  Hades{or, Hell}, where is your victory?"{Hosea 13:14} ^55

The sting of death is sin, and the power of sin is the law. ^56

But thanks be to [[people/YHVH|God]], who gives us the victory through our [[people/YHVH|Lord Jesus Christ]]. ^57

Therefore, my beloved brothers, be steadfast, immovable, always abounding in the [[people/YHVH|Lord]]'s work, because you know that your labor is not in vain in the Lord. ^58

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