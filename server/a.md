# xây dựng ứng dụng

# I . setup môi trường nodejs project

## **Tạo folder **

ta sẽ setup môi trường nodejs project + ts như trong **02-NodejsTS(Ch02)** mà mình đã học

**_nội dung bài trước_**

### tiến hành cài đặt nodejs + ts + eslint + prettier

bật terminal

```bash
npm init -y --tạo package.json
npm i typescript -D --vì nó chỉ dùng để làm , chứ sản phẩm vẫn là js
npm i @types/node -D -thêm kiểu ts cho thằng nodejs hiểu
npm install eslint prettier eslint-config-prettier eslint-plugin-prettier @typescript-eslint/eslint-plugin @typescript-eslint/parser ts-node tsc-alias tsconfig-paths rimraf nodemon -D

```

**eslint**: Linter (bộ kiểm tra lỗi) chính
**prettier**: Code formatter chính
**eslint-config-prettier**: Cấu hình ESLint để không bị xung đột với Prettier
**eslint-plugin-prettier**: Dùng thêm một số rule prettier cho eslint
**@typescript-eslint/eslint-plugin**: ESLint plugin cung cấp các rule cho Typescript
**@typescript-eslint/parser**: Parser cho phép ESLint kiểm tra lỗi Typescript
**ts-node**: Dùng để chạy TypeScript code trực tiếp mà không cần build
**tsc-alias**: Xử lý alias khi build
**tsconfig-paths**: Khi setting alias import trong dự án dùng ts-node thì chúng ta cần dùng tsconfig-paths để nó hiểu được paths và baseUrl trong file tsconfig.json
**rimraf**: Dùng để xóa folder dist khi trước khi build
**nodemon**: Dùng để tự động restart server khi có sự thay đổi trong code

### cấu hình ts bằng file tsconfig.json

tạo cùng cấp với package.json

```bash
touch tsconfig.json
```

thêm vào tsconfig.json nội dung sau

```json
{
  "compilerOptions": {
    "module": "CommonJS", // Quy định output module được sử dụng
    "moduleResolution": "node", //
    "target": "ES2020", // Target ouput cho code
    "outDir": "dist", // Đường dẫn output cho thư mục build
    "esModuleInterop": true /* Emit additional JavaScript to ease support for importing CommonJS modules. This enables 'allowSyntheticDefaultImports' for type compatibility. */,
    "strict": true /* Enable all strict type-checking options. */,
    "skipLibCheck": true /* Skip type checking all .d.ts files. */,
    "baseUrl": ".", // Đường dẫn base cho các import
    "paths": {
      "~/*": ["src/*"] // Đường dẫn tương đối cho các import (alias)
    }
  },
  "ts-node": {
    "require": ["tsconfig-paths/register"]
  },
  "files": ["src/type.d.ts"], // Các file dùng để defined global type cho dự án
  "include": ["src/**/*"] // Đường dẫn include cho các file cần build
}
```

### cấu hình eslint bằng file .eslintrc

cài extensions eslint
tạo file .eslintrc

```bash
touch .eslintrc
```

nội dung

```js
{
  "root": true,
  "parser": "@typescript-eslint/parser",
  "plugins": ["@typescript-eslint", "prettier"],
  "extends": ["eslint:recommended", "plugin:@typescript-eslint/recommended", "eslint-config-prettier", "prettier"],
  "rules": {
    "@typescript-eslint/no-explicit-any": "off",
    "@typescript-eslint/no-unused-vars": "off",
    "prettier/prettier": [
      "warn",
      {
        "arrowParens": "always",
        "semi": false,
        "trailingComma": "none",
        "tabWidth": 2,
        "endOfLine": "auto",
        "useTabs": false,
        "singleQuote": true,
        "printWidth": 120,
        "jsxSingleQuote": true
      }
    ]
  }
}

```

cài thêm .eslintignore để loại bỏ những file mà mình không muốn nó format code của mình

tạo file .eslintignore

```bash
touch .eslintignore
```

nội dung

```js
node_modules/
dist/
```

nghĩa là nếu có kiểm tra và fix format code thì k đụng vào các thư mục trên

### cấu hình cho prettier tự canh chỉnh lề cho đẹp

cài extensions prettier
tạo file .prettierrc để cấu hình

```bash
touch .prettierrc
```

nội dung .prettierrc là

```js
{
  "arrowParens": "always",
  "semi": false,
  "trailingComma": "none",
  "tabWidth": 2,
  "endOfLine": "auto",
  "useTabs": false,
  "singleQuote": true,
  "printWidth": 120,
  "jsxSingleQuote": true
}

```

cài thêm file .prettierignore để nó k canh lề cho những cái mình k thích

```bash
touch .prettierignore
```

nội dung .prettierignore là

```js
node_modules/
dist/
```

### editor để chuẩn hóa khi code

cài extensions EditorConfig for VS Code
tạo file .editorconfig

```bash
touch .editorconfig
```

nội dung .editorconfig

```js
indent_size = 2
indent_style = space
```

### thêm .gitignore

để tránh push những thứ k cần thiết lên git
tạo file .gitignore

```bash
touch .gitignore
```

mọi người vào trang này [link](https://www.toptal.com/developers/gitignore)
tìm nodejs

và chép nội dung đó vào file

### cấu hình nodemon.json

tạo file nodemon.json

```bash
touch nodemon.json
```

nội dung

```json
{
  "watch": ["src"],
  "ext": ".ts,.js", //trecking các file có ts và js
  "ignore": [], //liệt kê file nào mà bạn k thích theo dõi vào
  "exec": "npx ts-node ./src/index.ts" //chạy file index
}
```

### cấu hình package.json

vào file package.json
thay script thành

```json
  "scripts": {
    "dev": "npx nodemon", //dùng để code
    "build": "rimraf ./dist && tsc && tsc-alias",//code xong build ra sản phẩm
    "start": "node dist/index.js", //run code vừa build, phải build trước
    "lint": "eslint .", //kiểm tra rỗi
    "lint:fix": "eslint . --fix",//fix lỗi
    "prettier": "prettier --check .",
    "prettier:fix": "prettier --write ."
  }

```

### tạo type.d.ts

tạo thư mục src
tạo thư mục src và tạo file type.d.ts

```bash
touch type.d.ts
```

type.d.ts là file giúp mình định nghĩa các kiểu dữ liệu của biến trong khi code ts
ta sẽ học nó sau nay
nếu mà file tsconfig bị lỗi, có thể là do nó bị lag
ta phải vào file tsconfig ctrl + shift + p gõ **restart ts server**

# II . Kiểm tra project vừa setup và cài đặt môi trường server routing với expressjs

```bash
npm run dev
```

kiểm tra xem code trong **index.ts** có hoạt động không
sau đó ta sẽ tiến hành **xóa hết code** trong **index.ts**, và code những cái liên quan đến expressjs

cài đặt expressjs phiên bản cho ts

```bash
npm i express
npm i @types/express -D //dành cho ts
```

file index.ts

```ts
import express from 'express'
const app = express()
const port = 3000
app.get('/', (req, res) => {
  res.send('hello world')
})

app.listen(port, () => {
  console.log(`Project twitter này đang chạy trên post ${port}`)
})
```

ta send thì sẽ nhận được 'hello world'

## express.Router

trên thực tế app.get chỉ dành cho các routing tổng mà thôi
nếu ta cần chia nhỏ các bộ routing như dự án của mình ta phải **express.Router**

**middleware**: là 1 tác vụ được chạy trước khi thực hiện các tác vụ khác

## III - Cấu trúc thư mục của dự án

cấu trúc dự án
📦src
┣ 📂constants
┃ ┣ 📜admin.message.ts
┃ ┣ 📜alert.message.ts
┃ ┣ 📜bloodInventory.ts
┃ ┣ 📜bloodrequest.message.ts
┃ ┣ 📜dir.ts
┃ ┣ 📜donation.message.ts
┃ ┣ 📜donationRegistration.message.ts
┃ ┣ 📜enums.ts
┃ ┣ 📜facility.message.ts
┃ ┣ 📜httpStatus.ts
┃ ┣ 📜message.ts
┃ ┗ 📜regex.ts
┣ 📂controllers
┃ ┣ 📜admin.controllers.ts
┃ ┣ 📜alerts.controllers.ts
┃ ┣ 📜bloodRequest.controllers.ts
┃ ┣ 📜bloods.controllers.ts
┃ ┣ 📜donationRegistration.controllers.ts
┃ ┣ 📜donations.controllers.ts
┃ ┣ 📜facility.controllers.ts
┃ ┣ 📜staffs.controllers.ts
┃ ┗ 📜users.controllers.ts
┣ 📂middlewares
┃ ┣ 📜alerts.middlewares.ts
┃ ┣ 📜auth.middleware.ts
┃ ┣ 📜bloodInventory.middleware.ts
┃ ┣ 📜bloodRequest.middlewares.ts
┃ ┣ 📜common.middlewares.ts
┃ ┣ 📜donationRegistration.middleware.ts
┃ ┣ 📜donations.middlewares.ts
┃ ┣ 📜error.middlewares.ts
┃ ┣ 📜facility.middlewares.ts
┃ ┣ 📜hasFacilityId.middlewares.ts
┃ ┣ 📜requireRole.middlewares.ts
┃ ┗ 📜users.middlewares.ts
┣ 📂models
┃ ┣ 📂request
┃ ┃ ┣ 📜alert.requests.ts
┃ ┃ ┣ 📜blood.request.ts
┃ ┃ ┣ 📜donation.requests.ts
┃ ┃ ┣ 📜facility.request.ts
┃ ┃ ┣ 📜registationdonation.request.ts
┃ ┃ ┗ 📜user.requests.ts
┃ ┣ 📂requests
┃ ┃ ┗ 📜bloodRequest.requests.ts
┃ ┣ 📂schema
┃ ┃ ┣ 📜admin.schemas.ts
┃ ┃ ┣ 📜alert.schemas.ts
┃ ┃ ┣ 📜bloodInventory.schemas.ts
┃ ┃ ┣ 📜bloodRequest.schemas.ts
┃ ┃ ┣ 📜donation.schemas.ts
┃ ┃ ┣ 📜DonationRegistration.schemas.ts
┃ ┃ ┣ 📜facility.schemas.ts
┃ ┃ ┣ 📜headStaff.schemas.ts
┃ ┃ ┣ 📜refreshToken.schemas.ts
┃ ┃ ┣ 📜staff.schemas.ts
┃ ┃ ┗ 📜users.schemas.ts
┃ ┗ 📜Errors.ts
┣ 📂routes
┃ ┣ 📜admin.routers.ts
┃ ┣ 📜alert.routers.ts
┃ ┣ 📜auth.routers.ts
┃ ┣ 📜blood.routers.ts
┃ ┣ 📜bloodRequest.routers.ts
┃ ┣ 📜donation.routers.ts
┃ ┣ 📜donationRegistration.routers.ts
┃ ┣ 📜facility.routers.ts
┃ ┣ 📜members.routers.ts
┃ ┗ 📜users.router.ts
┣ 📂seed
┃ ┣ 📜createAdmin.ts
┃ ┣ 📜createbloodbank.ts
┃ ┣ 📜createHeadstaff.ts
┃ ┣ 📜createStaff.ts
┃ ┗ 📜howToUseSeed.md
┣ 📂services
┃ ┣ 📜admin.services.ts
┃ ┣ 📜alerts.services.ts
┃ ┣ 📜bloodRequest.services.ts
┃ ┣ 📜bloods.services.ts
┃ ┣ 📜database.services.ts
┃ ┣ 📜donationRegistration.services.ts
┃ ┣ 📜donations.services.ts
┃ ┣ 📜facility.servies.ts
┃ ┣ 📜staff.services.ts
┃ ┗ 📜users.servicec.ts
┣ 📂utils
┃ ┣ 📜auth.utils.ts
┃ ┣ 📜crypto.ts
┃ ┣ 📜files.ts
┃ ┣ 📜findUserById.ts
┃ ┣ 📜findUserNamebyUserID.ts
┃ ┣ 📜generateEmailHTML.ts
┃ ┣ 📜getAllUser.ts
┃ ┣ 📜getIdBloodINventory.ts
┃ ┣ 📜handlers.ts
┃ ┣ 📜jwt.ts
┃ ┣ 📜mailer.ts
┃ ┣ 📜port.utils.ts
┃ ┣ 📜sendNotification.utils.ts
┃ ┣ 📜takeCitizenIDByID.ts
┃ ┣ 📜updateBloodStatus.ts
┃ ┣ 📜validation.ts
┃ ┗ 📜verify-forgotpassword-mailer.ts
┣ 📜.DS_Store
┣ 📜index.ts
┣ 📜testing.ts
┗ 📜type.d.ts
Giải thích các thư mục:

dist: Thư mục chứa các file build
src: Thư mục chứa mã nguồn
src/constants: Chứa các file chứa các hằng số
src/middlewares: Chứa các file chứa các hàm xử lý middleware, như validate, check token, sanitize(lọc dữ liệu vd: ngta gữi 10 file, mình lọc lấy 2 file cho lên server thôi )
src/controllers: Chứa các file nhận request, gọi đến service để xử lý logic nghiệp vụ, trả về response
src/services: Chứa các file chứa method gọi đến database để xử lý logic nghiệp vụ
src/models: Chứa các file chứa các model
src/routes: Chứa các file chứa các route
src/utils: Chứa các file chứa các hàm tiện ích, như mã hóa, gửi email, ...
Còn lại là những file config cho project như .eslintrc, .prettierrc, ... mình sẽ giới thiệu ở bên dưới
