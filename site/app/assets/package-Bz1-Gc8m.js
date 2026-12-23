var e=`{
  "name": "toolshed-web",
  "version": "0.4.0",
  "private": true,
  "description": "Toolshed web site and API for members and volunteers",
  "type": "module",
  "main": "dist/server.js",
  "scripts": {
    "build": "tsc",
    "start": "node dist/server.js"
  },
  "dependencies": {
    "@grpc/grpc-js": "^1.10.0",
    "@grpc/proto-loader": "^0.7.12",
    "cookie-parser": "^1.4.6",
    "express": "^4.19.2"
  },
  "devDependencies": {
    "@types/cookie-parser": "^1.4.7",
    "@types/express": "^4.17.21",
    "typescript": "^5.4.0"
  }
}
`;export{e as default};