function generateWelcomeEmailHTML({ name, message }: { name: string; message: string }) {
  return `
  <!DOCTYPE html>
  <html lang="vi">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Tài khoản đã xác thực - Blood Donation</title>
      <style>
        body {
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          background-color: #f4f6f8;
          margin: 0;
          padding: 20px;
          color: #333;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #ffffff;
          border-radius: 10px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
          padding: 40px 36px;
        }
        h2 {
          font-size: 26px;
          color: #6c2da0;
          margin: 0 0 16px;
          text-align: center;
        }
        p {
          font-size: 16px;
          line-height: 1.6;
          margin-bottom: 16px;
        }
        .badge {
          display: inline-block;
          background: #e8f5e9;
          color: #2e7d32;
          font-weight: 600;
          padding: 10px 18px;
          border-radius: 999px;
          margin: 8px 0 20px;
        }
        .footer {
          border-top: 1px solid #e0e0e0;
          padding-top: 20px;
          text-align: center;
          font-size: 14px;
          color: #888;
          margin-top: 32px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h2>Blood Donation</h2>
        <p>Xin chào <strong>${name}</strong>,</p>
        <p>${message}</p>
        <p style="text-align:center;">
          <span class="badge">✓ Tài khoản đã được xác thực</span>
        </p>
        <p>Bạn có thể đăng nhập ngay và bắt đầu sử dụng ứng dụng.</p>
        <div class="footer">
          <p>Cảm ơn bạn đã đồng hành cùng chương trình hiến máu.</p>
          <p>The Blood Donation Team</p>
        </div>
      </div>
    </body>
  </html>
  `
}

export default generateWelcomeEmailHTML
