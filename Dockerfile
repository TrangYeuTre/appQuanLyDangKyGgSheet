FROM node:alpine

WORKDIR /usr/src/app/appQuanLyDangKyGgSheet

COPY package.json .

RUN npm install 

COPY . .

ENV PORT=3001

EXPOSE $PORT

CMD ["npm","run","dev"]