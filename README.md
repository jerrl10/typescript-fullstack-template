## Install

1) Run the `npm ci` command for each folder:

```
cd backend && npm ci && cd .. &&
cd client  && npm ci && cd ..
```

2) For the backend, setup the `.env` file by copying `.env.example`

## Usage

3) After you've installed the dependencies, open two terminals and run in each:

```
cd backend && npm run watch
cd client  && npm run watch
```

4) Done.

## Run in production

*This is already setup via continuous integration, but here's the gist of it:*

1) Install dependencies
2) Build `cd backend && npm run build`
3) Build `cd client  && npm run build`
4) Then just run the backend with something like `pm2 start backend/dist/index.js`

Voila. Simple!

## Recommendations

Use `volta` (https://volta.sh/) for Node.js version management. It automatically selects the correct Node.js version based on version specified package.json.

## License

This codebase is proprietary. You may not use, copy, modify or distribute it without prior written permission from the repository owner.
