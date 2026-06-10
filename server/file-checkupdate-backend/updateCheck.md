loại bỏ loginvalidation của user 
ở app tổng tạo 1 đường dẫn mới app.use("/auth",authRoters) ở trong những đường dẫn này 
sẽ xài chung những chức năng mà 3 người dùng admin member staff sẽ xài 
ví dụ : login logout ,....

tạo 1 middleware auth dành cho cả 3 ( đang viết đối với login)
cơ bản login sẽ cần email và passowrd để hoạt động
mà ta lại có tận 3 bảng người dùng khác nhau 
nên chính vì thế phải chạy qua cả 3 table check xem có email và password này không 
nếu có thì đẩy tiếp qua controllder 
controller sẽ vào authCOntroller