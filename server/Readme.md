# 📝 Luồng Đăng Ký Tài Khoản Người Dùng (Member) – Blood Donation

## 1. Người dùng nhấn nút `Đăng ký`

- Khi nhấn vào nút `Đăng ký`, frontend sẽ gửi yêu cầu `POST` đến API endpoint `/register`.
- Người dùng nhập các thông tin cần thiết vào form (được gói trong **RegisterReqBody**).

---

## 2. Backend xử lý tại Controller

Tại `registerController`, dữ liệu được nhận từ client và truyền xuống service để xử lý:

```ts
const result = await UserServicess.register(req.body)
```

---

## 3. Xử lý trong Register Service

###  Bước 1: Nhận và phân tích payload

- Payload chính là dữ liệu từ form đăng ký (RegisterReqBody).

###  Bước 2: Tạo `user_id`

```ts
const user_id = new ObjectId()
```

###  Bước 3: Tạo `email_verify_token`

```ts
const email_verify_token = await this.signEmailVerifyToken({
  user_id: user_id.toString(),
  verify: UserVerifyStatus.Unverified
})
```

### Bước 4: Tạo object `User` và lưu vào MongoDB

```ts
const result = await DatabaseService.users.insertOne(
  new User({
    ...payload,
    _id: user_id,
    email_verify_token,
    username: `user${user_id.toString()}`,
    password: hashPassword(payload.password),
    date_of_birth: new Date(payload.date_of_birth),
    role: UserRole.User
  })
)
```

> 🔒 _Password người dùng được hash trước khi lưu vào database để đảm bảo bảo mật._

---

## 4. Gửi Email Xác Thực

Sau khi lưu user thành công, backend sẽ gọi hàm `sendVerificationEmail` để gửi email xác thực:

```ts
await sendVerificationEmail(payload.email, email_verify_token)
```

### 📧 Nội dung email (dùng `nodemailer`):

- Gửi từ địa chỉ cấu hình trong `.env` (SMTP Gmail)
- Chứa link xác thực:  
  `https://yourfrontend.com/verify-email?token=${token}`

```ts
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
})
```

---

## 5. Người dùng nhấn vào link xác thực trong email

- Khi nhấn vào nút "Xác thực Email", người dùng được điều hướng đến route:  
  `https://yourfrontend.com/verify-email?token=...`
- Frontend sẽ gọi API `/verify-email` và truyền `token` để xác thực.

---

## 6. Sau khi xác thực, tạo Access Token và Refresh Token

```ts
const [access_token, refresh_token] = await this.signAccessRefershToken({
  user_id: user_id.toString(),
  verify: UserVerifyStatus.Unverified
})
```

### ➕ Decode và lưu refresh token vào collection `RefreshTokens`:

```ts
const { iat, exp } = await this.decodeRefreshToken(refresh_token)

await DatabaseService.RefreshTokens.insertOne(
  new RefreshToken({
    user_id: new ObjectId(user_id),
    token: refresh_token,
    iat,
    exp
  })
)
```

---

##  Kết thúc luồng đăng ký

Sau tất cả các bước:

- Người dùng đã đăng ký tài khoản
- Đã nhận email xác thực
- Được cấp token đăng nhập sau khi xác thực

---
