import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import ProductRoute from './routes/ProductRoute.js'
import OrderRoute from './routes/OrderRoute.js';
import TableRoute from './routes/TableRoute.js';
dotenv.config()

const app = express()
const port = process.env.APP_PORT || 5000

app.use(cors())
app.use(express.json())
app.get('/', (req, res) => {
    res.send('this running')
})
app.use(ProductRoute)
app.use(OrderRoute);
app.use(TableRoute);

app.listen(port, () => {
    console.log(`Server listening on port ${port}`)
})

export default app
