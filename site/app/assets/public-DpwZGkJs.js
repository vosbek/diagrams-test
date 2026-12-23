var e=`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Toolshed</title>
  </head>
  <body>
    <h1>Toolshed</h1>
    <p>Borrow a drill, a ladder or a lawnmower from your neighbourhood tool library.</p>
    <ul id="tools"></ul>
    <script type="module">
      const list = document.getElementById('tools');
      const tools = await (await fetch('/api/tools')).json();
      for (const t of tools) {
        const li = document.createElement('li');
        li.textContent = \`\${t.name} (\${t.category})\${t.available ? '' : ' - out on loan'}\`;
        list.append(li);
      }
    <\/script>
  </body>
</html>
`;export{e as default};