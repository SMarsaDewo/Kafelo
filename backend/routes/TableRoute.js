import express from 'express';
import { getTables, getTableById, createTable, updateTableStatus, deleteTable } from '../controller/TableController.js';

const router = express.Router();

router.get('/tables', getTables);
router.post('/tables', createTable);
router.get('/tables/:id', getTableById);
router.patch('/tables/:id', updateTableStatus);
router.delete('/tables/:id', deleteTable);

export default router;
