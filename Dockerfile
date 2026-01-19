
# Use Node 20 (match your local version)
FROM node:20.11.1


# 1️⃣ Set working directory inside the container
WORKDIR /app  

# 2️⃣ Copy package.json and package-lock.json first (for faster builds)
COPY package*.json ./



# 3️⃣ Install dependencies
RUN npm install

RUN npm install -g nodemon

# 4️⃣ Copy the rest of your app files
COPY . .


# 5️⃣ Expose the port your app listens on
EXPOSE 5000

CMD ["node","index.js"]