# SeriesHub homework

This project implements the SeriesHub JavaScript and JSON data functions from the assignment. It demonstrates reading JSON data, using array methods, making immutable updates, saving updated data, and fixing three bugs.

## Run the check

```bash
node check.js
```

To create `series-updated.json` after the immutable update example, run:

```bash
node save-updated.js
```

## Questions

### 1. Why does `addEpisode` need more than `{ ...show }`?

The function creates a new series object, a new `seasons` array, and a new season object for the season being updated. It also creates a new `episodes` array before adding the new episode. This keeps the original series, season, and episode arrays unchanged while reusing objects that were not edited.

### 2. Why did the copy in bug #3 not help?

`{ ...show }` only makes a shallow copy of the outer series object. The copied object still points to the same `seasons` array and the same first-season object as the original. Pushing into that shared nested array therefore changed the original series too.
