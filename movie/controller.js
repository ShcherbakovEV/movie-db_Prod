import { getAll, remove, get, save, rate } from './model.js';
import { render as form } from './form.js';
import handlebars from 'handlebars';
import { readFileSync } from 'fs';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

// Зірочка для рейтингу
handlebars.registerHelper("star", function (rating, value) {
  return rating >= value ? "✭" : "✩";
});
// Середній рейтинг
handlebars.registerHelper("overall", function (sum, num) {
  const avg = Math.round((sum / num) * 10) / 10;
  return isNaN(avg) ? 0 : avg;
});

const listItem = handlebars.compile(
    readFileSync(
        `${dirname(fileURLToPath(import.meta.url))}/views/list-item.handlebars`,
        'utf-8',
    ),
);
export async function listAction(request, response) {
    const movies = await getAll(request.user.id);
    response.render('list', { layout: false, movies, partials: { listItem } });
}
export async function removeAction(request, response) {
    const id = parseInt(request.params.id, 10);
    await remove(id, request.user.id);
    response.redirect(request.baseUrl);
}
export async function formAction(request, response) {
    let movie = { id: '', title: '', year: '', public: '' };
    if (request.params.id) {
        movie = await get(parseInt(request.params.id, 10), request.user.id);
    }
    const body = form(movie);
    response.send(body);
}
export async function saveAction(request, response) {
    const movie = {
        id: request.body.id,
        title: request.body.title,
        year: request.body.year,
        public: request.body.public === '1' ? 1 : 0,
    };
    await save(movie, request.user.id);
    response.redirect(request.baseUrl);
}
export async function rateAction(request, response) {
    const rating = {
        movie: parseInt(request.params.movie, 10),
        user: request.user.id,
        rating: parseInt(request.params.rating, 10),
    };
    await rate(rating);
    response.redirect(request.baseUrl);
}
