The entry point is a menu where the user can select amonst these options:

- A "recently viewed" document. These are in a list.
- Loading a new document with an `<input>` element of type `file`.

Once a document is on display because the user clicked it, how can the
user come back to the main menu?

An interesting answer: by using the "previous page" command of their
web browser. On iPhone this is "swipe right from left edge".

----

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

[This page][1] has a "Viewer" entry that's interesting. It alas does
not make it clear what the entry points for the viewer are.

[1]: https://mozilla.github.io/pdf.js/getting_started/

The source repository of PDF.js has an `examples` directory that looks
promising, in particular its `mobile-viewer` subdirectory.
