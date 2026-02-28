---
type: person
person_id: Gad_1
---
# Gad 

## Tribe
Gad


## Relationships
 - [[books/Genesis/Genesis 30#^11|Genesis 30:11]]: son of [[Jacob|Jacob]] 
 - [[books/Genesis/Genesis 30#^11|Genesis 30:11]]: son of [[Zilpah|Zilpah]] 
 - [[books/Genesis/Genesis 30#^11|Genesis 30:11]]: half-brother of [[Reuben|Reuben]] 
 - [[books/Genesis/Genesis 30#^11|Genesis 30:11]]: half-brother of [[Simeon|Simeon]] 
 - [[books/Genesis/Genesis 30#^11|Genesis 30:11]]: half-brother of [[Levi|Levi]] 
 - [[books/Genesis/Genesis 30#^11|Genesis 30:11]]: half-brother of [[Judah|Judah]] 
 - [[books/Genesis/Genesis 30#^11|Genesis 30:11]]: half-brother of [[Dan|Dan]] 
 - [[books/Genesis/Genesis 30#^11|Genesis 30:11]]: half-brother of [[Naphtali|Naphtali]] 
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: brother of [[Asher|Asher]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: half-brother of [[Issachar|Issachar]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: half-brother of [[Zebulun|Zebulun]] 
 - [[books/Genesis/Genesis 30#^21|Genesis 30:21]]: half-brother of [[Dinah|Dinah]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Joseph|Joseph]] 
 - [[books/Genesis/Genesis 35#^17|Genesis 35:17]]: half-brother of [[Benjamin|Benjamin]] 
 - [[books/Genesis/Genesis 46#^16|Genesis 46:16]]: father of [[Ziphion|Ziphion]] 
 - [[books/Genesis/Genesis 46#^16|Genesis 46:16]]: father of [[Haggi|Haggi]] 
 - [[books/Genesis/Genesis 46#^16|Genesis 46:16]]: father of [[Shuni|Shuni]] 
 - [[books/Genesis/Genesis 46#^16|Genesis 46:16]]: father of [[Ezbon|Ezbon]] 
 - [[books/Genesis/Genesis 46#^16|Genesis 46:16]]: father of [[Eri|Eri]] 
 - [[books/Genesis/Genesis 46#^16|Genesis 46:16]]: father of [[Arodi|Arodi]] 
 - [[books/Genesis/Genesis 46#^16|Genesis 46:16]]: father of [[Areli|Areli]] 
 - [[books/Numbers/Numbers 1#^14|Numbers 1:14]]: ancestor of [[Deuel|Deuel]] 
 - [[books/Numbers/Numbers 13#^15|Numbers 13:15]]: ancestor of [[Machi|Machi]] 
 - [[books/1 Chronicles/1 Chronicles 5#^12|1 Chronicles 5:12]]: ancestor of [[Joel_4|Joel]] 
 - [[books/1 Chronicles/1 Chronicles 5#^12|1 Chronicles 5:12]]: ancestor of [[Shapham|Shapham]] 
 - [[books/1 Chronicles/1 Chronicles 5#^12|1 Chronicles 5:12]]: ancestor of [[Janai|Janai]] 
 - [[books/1 Chronicles/1 Chronicles 5#^12|1 Chronicles 5:12]]: ancestor of [[Shaphat_4|Shaphat]] 
 - [[books/1 Chronicles/1 Chronicles 5#^13|1 Chronicles 5:13]]: ancestor of [[Meshullam_3|Meshullam]] 
 - [[books/1 Chronicles/1 Chronicles 5#^13|1 Chronicles 5:13]]: ancestor of [[Sheba_5|Sheba]] 
 - [[books/1 Chronicles/1 Chronicles 5#^13|1 Chronicles 5:13]]: ancestor of [[Jorai|Jorai]] 
 - [[books/1 Chronicles/1 Chronicles 5#^13|1 Chronicles 5:13]]: ancestor of [[Jacan|Jacan]] 
 - [[books/1 Chronicles/1 Chronicles 5#^13|1 Chronicles 5:13]]: ancestor of [[Zia|Zia]] 
 - [[books/1 Chronicles/1 Chronicles 5#^13|1 Chronicles 5:13]]: ancestor of [[Eber_2|Eber]] 
 - [[books/1 Chronicles/1 Chronicles 5#^14|1 Chronicles 5:14]]: ancestor of [[Buz_2|Buz]] 
 - [[books/1 Chronicles/1 Chronicles 5#^15|1 Chronicles 5:15]]: ancestor of [[Guni_2|Guni]] 
 - [[books/1 Chronicles/1 Chronicles 12#^9|1 Chronicles 12:9]]: ancestor of [[Ezer_4|Ezer]] 
 - [[books/1 Chronicles/1 Chronicles 12#^9|1 Chronicles 12:9]]: ancestor of [[Obadiah_6|Obadiah]] 
 - [[books/1 Chronicles/1 Chronicles 12#^9|1 Chronicles 12:9]]: ancestor of [[Eliab_4|Eliab]] 
 - [[books/1 Chronicles/1 Chronicles 12#^10|1 Chronicles 12:10]]: ancestor of [[Mishmannah|Mishmannah]] 
 - [[books/1 Chronicles/1 Chronicles 12#^10|1 Chronicles 12:10]]: ancestor of [[Jeremiah_4|Jeremiah]] 
 - [[books/1 Chronicles/1 Chronicles 12#^11|1 Chronicles 12:11]]: ancestor of [[Attai_2|Attai]] 
 - [[books/1 Chronicles/1 Chronicles 12#^11|1 Chronicles 12:11]]: ancestor of [[Eliel_6|Eliel]] 
 - [[books/1 Chronicles/1 Chronicles 12#^12|1 Chronicles 12:12]]: ancestor of [[Johanan_5|Johanan]] 
 - [[books/1 Chronicles/1 Chronicles 12#^12|1 Chronicles 12:12]]: ancestor of [[Elzabad|Elzabad]] 
 - [[books/1 Chronicles/1 Chronicles 12#^13|1 Chronicles 12:13]]: ancestor of [[Jeremiah_5|Jeremiah]] 
 - [[books/1 Chronicles/1 Chronicles 12#^13|1 Chronicles 12:13]]: ancestor of [[Machbannai|Machbannai]] 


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