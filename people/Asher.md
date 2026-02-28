---
type: person
person_id: Asher_1
---
# Asher 

## Tribe
Asher


## Relationships
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: son of [[Jacob|Jacob]] 
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: son of [[Zilpah|Zilpah]] 
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: half-brother of [[Reuben|Reuben]] 
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: half-brother of [[Simeon|Simeon]] 
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: half-brother of [[Levi|Levi]] 
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: half-brother of [[Judah|Judah]] 
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: half-brother of [[Dan|Dan]] 
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: half-brother of [[Naphtali|Naphtali]] 
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: brother of [[Gad|Gad]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: half-brother of [[Issachar|Issachar]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: half-brother of [[Zebulun|Zebulun]] 
 - [[books/Genesis/Genesis 30#^21|Genesis 30:21]]: half-brother of [[Dinah|Dinah]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Joseph|Joseph]] 
 - [[books/Genesis/Genesis 35#^17|Genesis 35:17]]: half-brother of [[Benjamin|Benjamin]] 
 - [[books/Genesis/Genesis 46#^17|Genesis 46:17]]: father of [[Imnah|Imnah]] 
 - [[books/Genesis/Genesis 46#^17|Genesis 46:17]]: father of [[Ishvah|Ishvah]] 
 - [[books/Genesis/Genesis 46#^17|Genesis 46:17]]: father of [[Ishvi|Ishvi]] 
 - [[books/Genesis/Genesis 46#^17|Genesis 46:17]]: father of [[Beriah|Beriah]] 
 - [[books/Genesis/Genesis 46#^17|Genesis 46:17]]: father of [[Serah|Serah]] 
 - [[books/Numbers/Numbers 1#^13|Numbers 1:13]]: ancestor of [[Ochran|Ochran]] 
 - [[books/Numbers/Numbers 13#^13|Numbers 13:13]]: ancestor of [[Michael|Michael]] 
 - [[books/Numbers/Numbers 34#^27|Numbers 34:27]]: ancestor of [[Shelomi|Shelomi]] 
 - [[books/Luke/Luke 2#^36|Luke 2:36]]: ancestor of [[Phanuel|Phanuel]] 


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