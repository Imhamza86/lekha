FROM node:22-alpine

WORKDIR /app

COPY server.js ./server.js
COPY index.html ./index.html
COPY parser.js ./parser.js
COPY tests ./tests

ENV PORT=3000
EXPOSE 3000

CMD ["node", "server.js"]
