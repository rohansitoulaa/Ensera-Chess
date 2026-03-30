FROM node:20

WORKDIR /app

ENV PORT=8011

COPY . .
RUN npm install --include=dev

EXPOSE 8011

CMD ["npx", "tsx", "src/index.ts"]
