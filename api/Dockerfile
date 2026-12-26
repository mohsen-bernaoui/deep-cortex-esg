FROM node:24-alpine
# bcrypt is compiled when no prebuilt binary fits.
RUN apk add --no-cache python3 make g++
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
RUN mkdir -p uploads logs && chown node uploads logs
USER node
EXPOSE 3000
CMD ["node", "server.js"]
