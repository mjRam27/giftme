FROM node:20-alpine AS backend

WORKDIR /app/backend

COPY backend/package.json backend/yarn.lock ./
RUN yarn install --frozen-lockfile

COPY backend ./

RUN npx prisma generate
RUN yarn build

EXPOSE 8001

CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main.js"]
