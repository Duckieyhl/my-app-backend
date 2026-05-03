const mongoose = require('mongoose');

const connectDB = async () => {
    console.log(">>> Đang kiểm tra DB_URL:", process.env.DB_URL);

    if (!process.env.DB_URL) {
        console.error("LỖI: Biến DB_URL chưa được định nghĩa trong .env hoặc dotenv chưa load!");
        return;
    }

    try {
        await mongoose.connect(process.env.DB_URL);
        console.log(' Kết nối Database thành công!');
    } catch (error) {
        console.log(" Kết nối MongoDB Atlas thất bại!");
        console.error(error.message);
    }
};

module.exports = connectDB;