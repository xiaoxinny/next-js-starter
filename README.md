# Next.js Starter

This template serves the purpose of making it simple for starting Next.js based frontend applications. The language used here is **`Typescript`**.

Before beginning, the following command must be ran to create the Next.js application:

```bash
    npx create-next-app@latest <app-name> --typescript --tailwind -app
```

Then, to test if it has been created successfully:

```bash
    cd <app-name>
    npm run dev
```

## Essential packages

Run the following command to install the packages below (make sure you have changed working directory to the newly created application):

- [Husky](https://typicode.github.io/husky/) (For pre-commit linting)
- [lint-staged](https://github.com/lint-staged/lint-staged) (For linting of staged files)
- [ESLint](https://eslint.org/) (Static code linting and debugging)
- [Prettier](https://prettier.io/) (Code formatting)

```bash
    npm install --save-dev husky lint-staged eslint prettier eslint-config-prettier eslint-plugin-prettier eslint-plugin-unicorn @typescript-eslint/parser @typescript-eslint/eslint-plugin typescript-eslint prettier-plugin-packagejson
```

Afterwards, run the following commands:

```bash
    npx husky init
    node --eval "fs.writeFileSync('.husky/pre-commit','npx lint-staged\n')"
```

Edit `package.json` to add these lines at the bottom of it:

```js
    "scripts": {
        // Other codes here, replace if necessary
        "lint": "eslint . --ext .ts,.tsx,.js,.jsx,.cjs",
        "lint:check": "eslint . --ext .ts,.tsx,.js,.jsx,.cjs --max-warnings=0",
        "format": "prettier --write .",
        "format:check": "prettier --check ."
    },
    // Other codes here
    "lint-staged": {
        "**/*.{ts,tsx,js,jsx,cjs,json,yml,yaml}": [
            "npm run format",
            "npm run format:check"
        ],
        "**/*.{ts,tsx,js,jsx,cjs}": [
            "npm run lint",
            "npm run lint:check"
        ]
    }
```

Heres the tricky part - You have to compare the current files inside `config_files` with the newly created application files that have the same name, and copy the lines of code you want over.

Usually, copying over what is missing inside those files from the current files is sufficient, or the whole file if it does not exist.

## Optional packages

These packages are great for quality of life, but may not be absolutely necessary.

### Packages

- [SWR](https://swr.vercel.app/) (For browser-based caching and efficient fetching of server data)
- [Storybook](https://storybook.js.org/) (For component-based previewing)

### Installation

#### `stale-while-revalidate` (SWR)

Run the following command to install the package:

```bash
    npm i --save-dev swr
```

And you can now import it into respective pages for use!

```tsx
    import useSWR from 'swr'
 
    function Profile ({ userId }) {
    const { data, error, isLoading } = useSWR(`/api/user/${userId}`, fetcher)
    
    if (error) return <div>failed to load</div>
    if (isLoading) return <div>loading...</div>
    
    // render data
    return <div>hello {data.name}!</div>
    }
```

#### `Storybook`

Storybook takes a slightly different approach to installation.

After you have initiated your base project in your framework and language of choice, you can install it on top, and Storybook will automatically analyze and adapt your project to allow for it to render your components separately.

Run the following command to install the package:

```bash
    # Make sure you are at the root of your project
    npx storybook@latest init
```

Storybook will automatically open up its interface at http://localhost:6006/, which then you can visit for live preview and manipulation of the components you have created in the project.

## Additional configuration

### [Tailwind CSS (v4)](https://nextjs.org/docs/app/getting-started/css#tailwind-css)

Assuming you did not run the first command with the `--tailwind` flag, you can still install manually for the latest version.

#### Step 1 - Install the packages

Run the following command:

```bash
    npm install -D tailwindcss @tailwindcss/postcss postcss
```

`postcss` adds CSS styles for compatibility across numerous browser.

At the same time, it translates your CSS and scoping names to be more generic, so conflicts and errors almost never occur.

Then, we update the configuration file:

```js
    // postcss.config.mjs
    const config = {
        plugins: {
            "@tailwindcss/postcss": {},
        },
    };

    export default config;
```

And import Tailwind CSS into our `app/global.css` file:

```css
    @import "tailwindcss";
```

Now you can use Tailwind with the application!

```tsx
    export default function Home() {
        return (
            <h1 className="text-3xl font-bold underline">
            Hello world!
            </h1>
        )
    }
```
