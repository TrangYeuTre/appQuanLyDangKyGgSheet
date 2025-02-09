FROM node:alpine

WORKDIR /usr/src/app/appQuanLyDangKyGgSheet

COPY package*.json ./usr/src/app/appQuanLyDangKyGgSheet

RUN npm install 

COPY . .

ENV PORT=3006

EXPOSE $PORT

CMD ["npm","run","dev"]