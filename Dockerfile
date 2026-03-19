#-------- Builder Stage --------
FROM node:25 AS builder
WORKDIR /build
COPY package*.json ./
RUN npm install
COPY . .

#-------- Final Stage --------
FROM gcr.io/distroless/nodejs20-debian12
WORKDIR /app

COPY --from=builder /build/node_modules ./node_modules
COPY --from=builder /build ./

EXPOSE 3000
CMD ["server.js"]