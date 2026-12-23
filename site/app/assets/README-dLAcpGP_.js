var e=`# Toolshed

A neighbourhood tool library: members borrow drills, ladders and lawnmowers instead of buying them,
and bring them back when they are done. Volunteers add donated tools to the catalog.

This is the sample system DevXP Landscape opens with. It is small on purpose: five services in four
languages, two databases, one message topic, so every box and line of its diagram can be checked
against the code here.

| Service | Language | What it does |
|---|---|---|
| \`services/web\` | TypeScript, Express | The web site and its JSON API for members and volunteers |
| \`services/catalog\` | Python, FastAPI | The tools, their categories, and holds on tools out on loan (Postgres) |
| \`services/loans\` | Java, Spring Boot | Lends tools over gRPC, records loans (Postgres), publishes loan events (Kafka) |
| \`services/fees\` | Go | Works out late fees over gRPC |
| \`services/notify\` | Python | Emails members about their loans, through an outside mail relay |

The gRPC contracts are in \`proto/\`. \`docker compose up --build\` runs it all.
`;export{e as default};