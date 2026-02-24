
#### To clone the repository, open a terminal, and run :

`git clone https://github.com/henk9/nextjs-foodies-app`

#### On Windows, use the [Git for Windows](https://git-scm.com/install/windows) terminal.

Then change directory if you want to see the Git Status :

`cd nextjs-foodies-app`

`git status`

On Windows, you don't run the code from the Git for Windows terminal. \
Instead open a *native Windows terminal* as administrator, also known as the [*Command Prompt*](https://www.lifewire.com/how-to-open-command-prompt-2618089).

To do that, I suggest you hold down the Windows key <kbd>⊞</kbd> and then press <kbd>r</kbd>.
Then type `cmd`, hold down <kbd>ctrl</kbd> + <kbd>↑</kbd> (the *shift* key), and press <kbd>↵</kbd> (the *enter* key).

Navigate to where you cloned the repository, for example :

`cd C:\zDown\henke\133-github\nextjs-foodies-app`

Provided that you have already installed [Node.js](https://nodejs.org/en/download), the next steps are to install the project and then run the developer server.

### To install the project, run :

`npm install --legacy-peer-deps`

as suggested in [this Stack Overflow answer](https://stackoverflow.com/a/69259680).

#### To run the developer server :

`npm run dev`

To see the app in action, visit [`http://localhost:3000/`](http://localhost:3000/).

If it all went well, expect your web browser to display something similar to what is shown in the picture below.

You may want to click "Browse Meals", and then maybe "View Details" for one of the meals, for example "Spicy Curry".

Then you may also want to press `Ctrl` + `u` to see the HTML source code, and maybe notice the dynamic `title` and the `<meta name="description" … >` tag  and its dynamic `content`.

!['The Foodies app running on a development server.](Foodies-app.webp)
