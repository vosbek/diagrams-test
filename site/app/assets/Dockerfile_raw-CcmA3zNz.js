var e=`# Built from the repo root (docker-compose.yml): the gRPC client reads proto/loans.proto.
FROM node:20-alpine AS build
WORKDIR /app
COPY services/web/package.json services/web/tsconfig.json ./
RUN npm install
COPY services/web/src ./src
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY services/web/public ./public
COPY proto ./proto
ENV PORT=3000
EXPOSE 3000
CMD ["node", "dist/server.js"]
`;export{e as default};