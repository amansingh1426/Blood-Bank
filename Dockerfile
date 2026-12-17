FROM node:22-bookworm-slim
WORKDIR /app
COPY server/ ./
RUN npm install --omit=dev
ENV NODE_ENV=production
USER node
EXPOSE 5000
CMD ["node","index.js"]
