FROM node:22-slim

# Install Python 3 + pip so both Node.js and Python bots run inside the panel
RUN apt-get update && apt-get install -y python3 python3-pip python3-venv procps && rm -rf /var/lib/apt/lists/*
RUN ln -s /usr/bin/python3 /usr/bin/python

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

ENV NODE_ENV=production
EXPOSE 3000

CMD ["npm", "run", "start"]
