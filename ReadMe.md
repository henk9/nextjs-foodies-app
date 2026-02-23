
#### To install the project, run :

`npm install`

#### To run the developer server :

`npm run dev`

To see the app in action, visit [`http://localhost:3000/`](http://localhost:3000/).

You may want to click "Browse Meals", and then maybe "View Details" for one of the meals, for example "Spicy Curry".

You may also want to press `Ctrl` + `u` to see the HTML source code, and maybe notice the `<title>` tag and the `<meta name="description">` tag  and its `content`.

---

##### Note

Expect to see a lot of : \
`npm warn ERESOLVE overriding peer dependency`

when running `npm install`.

This seems to be some ESLint bug in Next.js. \
It should not affect how the demo app runs. \
(ESLint also seems to work fine despite the warnings.)

The warnings can be silenced by running :

`npm install --legacy-peer-deps`

as suggested in [this Stack Overflow answer](https://stackoverflow.com/a/69259680).