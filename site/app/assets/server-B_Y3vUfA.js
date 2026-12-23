var e=`import express from 'express';
import cookieParser from 'cookie-parser';
import { routes } from './routes.js';

const app = express();
app.use(express.json());
app.use(cookieParser(process.env.SESSION_SECRET));
app.use(express.static('public'));
app.use(routes);

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(\`toolshed web on :\${port}\`));
`;export{e as default};