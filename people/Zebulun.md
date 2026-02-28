---
type: person
person_id: Zebulun_1
---
# Zebulun 

## Tribe
Zebulun


## Relationships
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: son of [[Jacob|Jacob]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: son of [[Leah|Leah]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: brother of [[Reuben|Reuben]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: brother of [[Simeon|Simeon]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: brother of [[Levi|Levi]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: brother of [[Judah|Judah]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: half-brother of [[Dan|Dan]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: half-brother of [[Naphtali|Naphtali]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: half-brother of [[Gad|Gad]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: half-brother of [[Asher|Asher]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: brother of [[Issachar|Issachar]] 
 - [[books/Genesis/Genesis 30#^21|Genesis 30:21]]: brother of [[Dinah|Dinah]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Joseph|Joseph]] 
 - [[books/Genesis/Genesis 35#^17|Genesis 35:17]]: half-brother of [[Benjamin|Benjamin]] 
 - [[books/Genesis/Genesis 46#^14|Genesis 46:14]]: father of [[Sered|Sered]] 
 - [[books/Genesis/Genesis 46#^14|Genesis 46:14]]: father of [[Elon_2|Elon]] 
 - [[books/Genesis/Genesis 46#^14|Genesis 46:14]]: father of [[Jahleel|Jahleel]] 
 - [[books/Numbers/Numbers 1#^9|Numbers 1:9]]: ancestor of [[Helon|Helon]] 
 - [[books/Numbers/Numbers 13#^10|Numbers 13:10]]: ancestor of [[Sodi|Sodi]] 
 - [[books/Numbers/Numbers 34#^25|Numbers 34:25]]: ancestor of [[Parnach|Parnach]] 
 - [[books/Judges/Judges 12#^11|Judges 12:11]]: ancestor of [[Elon_3|Elon]] 
 - [[books/1 Chronicles/1 Chronicles 27#^19|1 Chronicles 27:19]]: ancestor of [[Obadiah_7|Obadiah]] 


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