---
type: person
person_id: Esau_1
---
# Esau 



## Relationships
 - [[books/Genesis/Genesis 25#^25|Genesis 25:25]]: son of [[Isaac|Isaac]] 
 - [[books/Genesis/Genesis 25#^25|Genesis 25:25]]: son of [[Rebekah|Rebekah]] 
 - [[books/Genesis/Genesis 26#^34|Genesis 26:34]]: husband of [[Judith|Judith]] 
 - [[books/Genesis/Genesis 26#^34|Genesis 26:34]]: husband of [[Basemath|Basemath]] 
 - [[books/Genesis/Genesis 28#^9|Genesis 28:9]]: husband of [[Mahalath|Mahalath]] 
 - [[books/Genesis/Genesis 36#^4|Genesis 36:4]]: father of [[Eliphaz|Eliphaz]] 
 - [[books/Genesis/Genesis 36#^4|Genesis 36:4]]: father of [[Reuel|Reuel]] 
 - [[books/Genesis/Genesis 36#^5|Genesis 36:5]]: father of [[Jeush|Jeush]] 
 - [[books/Genesis/Genesis 36#^5|Genesis 36:5]]: father of [[Jalam|Jalam]] 
 - [[books/Genesis/Genesis 36#^5|Genesis 36:5]]: father of [[Korah|Korah]] 
 - [[books/Genesis/Genesis 36#^34|Genesis 36:34]]: ancestor of [[Husham|Husham]] 
 - [[books/Genesis/Genesis 36#^36|Genesis 36:36]]: ancestor of [[Samlah|Samlah]] 
 - [[books/Genesis/Genesis 36#^37|Genesis 36:37]]: ancestor of [[Shaul|Shaul]] 
 - [[books/Genesis/Genesis 36#^40|Genesis 36:40]]: ancestor of [[Timna_2|Timna]] 
 - [[books/Genesis/Genesis 36#^40|Genesis 36:40]]: ancestor of [[Alvah|Alvah]] 
 - [[books/Genesis/Genesis 36#^40|Genesis 36:40]]: ancestor of [[Jetheth|Jetheth]] 
 - [[books/Genesis/Genesis 36#^41|Genesis 36:41]]: ancestor of [[Oholibamah|Oholibamah]] 
 - [[books/Genesis/Genesis 36#^41|Genesis 36:41]]: ancestor of [[Elah|Elah]] 
 - [[books/Genesis/Genesis 36#^41|Genesis 36:41]]: ancestor of [[Pinon|Pinon]] 
 - [[books/Genesis/Genesis 36#^42|Genesis 36:42]]: ancestor of [[Mibzar|Mibzar]] 
 - [[books/Genesis/Genesis 36#^43|Genesis 36:43]]: ancestor of [[Magdiel|Magdiel]] 
 - [[books/Genesis/Genesis 36#^43|Genesis 36:43]]: ancestor of [[Iram|Iram]] 
 - [[books/Numbers/Numbers 20#^14|Numbers 20:14]]: ancestor of [[King of Edom|King of Edom]] 


```dataviewjs
const currentPath = dv.current().file.path;
const chapters = dv.pages().where(p => p.type === "chapter");
let results = [];

for (let p of chapters) {
    // Load the actual text content of the chapter file
    const content = await dv.io.load(p.file.path);
    const lines = content.split('\n');

    // Find the line that links to the current file
    const matchingLine = lines.find(line => line.includes(`[[${currentPath.replace('.md', '')}`) || line.includes(`${p.file.outlinks.find(ol => ol.path === currentPath)?.display}]]`));

    if (matchingLine) {
        // Extract the anchor (the block ID after the ^)
        const anchorMatch = matchingLine.match(/\^(\d+)/);
        const anchor = anchorMatch ? anchorMatch[1] : "";
        
        // Construct display: "Exodus 2:5"
        const display = `${p.book} ${p.chapter}${anchor ? ":" + anchor : ""}`;
        
        // Link to the block: [[Exodus 2#^5|Exodus 2:5]]
        results.push(dv.fileLink(`${p.file.name}#^${anchor}`, false, display));
    }
}

dv.header(2, 'Mention in verses:')
if (results.length > 0) {
    dv.list(results);
} else {
	dv.paragraph('No verses found')
}
```