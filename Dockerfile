# Use Node.js optimal Alpine image
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install packages
RUN npm install

# Copy source code and Prisma schema
COPY . .

# Generate Prisma client and build typescript
RUN npx prisma generate
RUN npm run build

# Expose API port
EXPOSE 3000

# Start application
CMD ["npm", "start"]
