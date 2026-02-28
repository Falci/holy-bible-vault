---
type: person
person_id: Simeon_1
---
# Simeon 

## Tribe
Simeon


## Relationships
 - [[books/Genesis/Genesis 29#^33|Genesis 29:33]]: son of [[Jacob|Jacob]] 
 - [[books/Genesis/Genesis 29#^33|Genesis 29:33]]: son of [[Leah|Leah]] 
 - [[books/Genesis/Genesis 29#^33|Genesis 29:33]]: brother of [[Reuben|Reuben]] 
 - [[books/Genesis/Genesis 29#^34|Genesis 29:34]]: brother of [[Levi|Levi]] 
 - [[books/Genesis/Genesis 29#^35|Genesis 29:35]]: brother of [[Judah|Judah]] 
 - [[books/Genesis/Genesis 30#^6|Genesis 30:6]]: half-brother of [[Dan|Dan]] 
 - [[books/Genesis/Genesis 30#^7|Genesis 30:7]]: half-brother of [[Naphtali|Naphtali]] 
 - [[books/Genesis/Genesis 30#^11|Genesis 30:11]]: half-brother of [[Gad|Gad]] 
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: half-brother of [[Asher|Asher]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: brother of [[Issachar|Issachar]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: brother of [[Zebulun|Zebulun]] 
 - [[books/Genesis/Genesis 30#^21|Genesis 30:21]]: brother of [[Dinah|Dinah]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Joseph|Joseph]] 
 - [[books/Genesis/Genesis 34#^26|Genesis 34:26]]: killer of [[Hamor|Hamor]] 
 - [[books/Genesis/Genesis 34#^26|Genesis 34:26]]: killer of [[Shechem|Shechem]] 
 - [[books/Genesis/Genesis 35#^17|Genesis 35:17]]: half-brother of [[Benjamin|Benjamin]] 
 - [[books/Genesis/Genesis 46#^10|Genesis 46:10]]: father of [[Jemuel|Jemuel]] 
 - [[books/Genesis/Genesis 46#^10|Genesis 46:10]]: father of [[Jamin|Jamin]] 
 - [[books/Genesis/Genesis 46#^10|Genesis 46:10]]: father of [[Ohad|Ohad]] 
 - [[books/Genesis/Genesis 46#^10|Genesis 46:10]]: father of [[Jachin|Jachin]] 
 - [[books/Genesis/Genesis 46#^10|Genesis 46:10]]: father of [[Zohar_2|Zohar]] 
 - [[books/Genesis/Genesis 46#^10|Genesis 46:10]]: father of [[Shaul_2|Shaul]] 
 - [[books/Numbers/Numbers 1#^6|Numbers 1:6]]: ancestor of [[Zurishaddai|Zurishaddai]] 
 - [[books/Numbers/Numbers 13#^5|Numbers 13:5]]: ancestor of [[Hori_2|Hori]] 
 - [[books/Numbers/Numbers 25#^14|Numbers 25:14]]: father of [[Salu|Salu]] 
 - [[books/Numbers/Numbers 34#^20|Numbers 34:20]]: ancestor of [[Ammihud_2|Ammihud]] 
 - [[books/1 Chronicles/1 Chronicles 4#^34|1 Chronicles 4:34]]: ancestor of [[Meshobab|Meshobab]] 
 - [[books/1 Chronicles/1 Chronicles 4#^34|1 Chronicles 4:34]]: ancestor of [[Jamlech|Jamlech]] 
 - [[books/1 Chronicles/1 Chronicles 4#^35|1 Chronicles 4:35]]: ancestor of [[Joel_2|Joel]] 
 - [[books/1 Chronicles/1 Chronicles 4#^35|1 Chronicles 4:35]]: ancestor of [[Asiel|Asiel]] 
 - [[books/1 Chronicles/1 Chronicles 4#^36|1 Chronicles 4:36]]: ancestor of [[Elioenai_2|Elioenai]] 
 - [[books/1 Chronicles/1 Chronicles 4#^36|1 Chronicles 4:36]]: ancestor of [[Jaakobah|Jaakobah]] 
 - [[books/1 Chronicles/1 Chronicles 4#^36|1 Chronicles 4:36]]: ancestor of [[Jeshohaiah|Jeshohaiah]] 
 - [[books/1 Chronicles/1 Chronicles 4#^36|1 Chronicles 4:36]]: ancestor of [[Asaiah_2|Asaiah]] 
 - [[books/1 Chronicles/1 Chronicles 4#^36|1 Chronicles 4:36]]: ancestor of [[Adiel|Adiel]] 
 - [[books/1 Chronicles/1 Chronicles 4#^36|1 Chronicles 4:36]]: ancestor of [[Jesimiel|Jesimiel]] 
 - [[books/1 Chronicles/1 Chronicles 4#^36|1 Chronicles 4:36]]: ancestor of [[Benaiah_3|Benaiah]] 
 - [[books/1 Chronicles/1 Chronicles 27#^16|1 Chronicles 27:16]]: ancestor of [[Maacah_8|Maacah]] 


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