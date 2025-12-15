require('dotenv').config();
const express = require('express');
const dbConnect = require('./confiq/dbConnction')
const cors = require('cors');
const path = require('path');
const categoryRouter = require('./routes/categoryRoute');
const adminRouter = require('./routes/adminRoute');
const productRouter = require('./routes/productRoute');


dbConnect();
const app = express();
const port = process.env.PORT || 3000;
app.use(cors({ "origin": "*" }));
app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.get('/', (req, res) => {

    return res.status(200).json({ status: 12 })
})
app.use('/api/admin', adminRouter);
app.use('/api/category', categoryRouter);
app.use('/api/product', productRouter);




app.listen(port, () => {
    console.log("ABC")
    console.log(`Server is live on : ${port}`)
})

