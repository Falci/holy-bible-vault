---
type: person
person_id: Joseph_1
---
# Joseph 



## Relationships
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: son of [[Jacob|Jacob]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: son of [[Rachel|Rachel]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Reuben|Reuben]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Simeon|Simeon]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Levi|Levi]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Judah|Judah]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Dan|Dan]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Naphtali|Naphtali]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Gad|Gad]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Asher|Asher]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Issachar|Issachar]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Zebulun|Zebulun]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Dinah|Dinah]] 
 - [[books/Genesis/Genesis 35#^17|Genesis 35:17]]: brother of [[Benjamin|Benjamin]] 
 - [[books/Genesis/Genesis 41#^45|Genesis 41:45]]: husband of [[Asenath|Asenath]] 
 - [[books/Genesis/Genesis 41#^51|Genesis 41:51]]: father of [[Manasseh|Manasseh]] 
 - [[books/Genesis/Genesis 45#^52|Genesis 45:52]]: father of [[Ephraim|Ephraim]] 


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