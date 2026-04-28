import express from 'express';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { router as movieRouter } from './movie/index.js';
import { engine } from 'express-handlebars';
import auth from './auth.js';
import { ensureLoggedIn } from 'connect-ensure-login';
const app = express();
// Використати порт із середовища Node.js або 8080 за замовчуванням
const PORT = process.env.PORT || 8080;
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views',  [`${dirname(fileURLToPath(import.meta.url))}/movie/views`]);
app.use(express.static(`${dirname(fileURLToPath(import.meta.url))}/public`));
app.use(express.urlencoded({ extended: false }));
auth(app);
app.use('/movie', ensureLoggedIn('/login.html'), movieRouter);
app.get('/', (request, response) => response.redirect('/movie'));
app.listen(PORT, () => {
   console.log(`Сервер слухає порт ${PORT}`);
});
