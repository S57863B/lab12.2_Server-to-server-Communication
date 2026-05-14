## Reflection
 
**Why reformat the API response?**  
The Useless Facts API returns six fields; the client only needs one. Trimming to `{ fact }` keeps the response small, hides implementation details, and gives us flexibility to swap the upstream source later without changing the client contract.
 
**Why send a generic error to the client?**  
The raw Axios error can contain internal URLs, stack traces, or auth tokens. A generic `500` message tells the client something went wrong without leaking server internals.
 
**Adding language support?**  
The Useless Facts API accepts a `language` query param. We could forward it from our own route:
```js
const lang = req.query.language || 'en';
const response = await axios.get(
  `https://uselessfacts.jsph.pl/api/v2/facts/random?language=${lang}`
);
```
Then the client calls `/api/fun-fact?language=de` for German facts.