import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const getTables = async (req, res) => {
  try {
    const tables = await prisma.table.findMany({
      include: {
        orders: true,
      },
    });
    res.status(200).json(tables);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const getTableById = async (req, res) => {
  try {
    const table = await prisma.table.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        orders: {
          include: {
            items: { include: { product: true } },
          },
        },
      },
    });
    res.status(200).json(table);
  } catch (error) {
    res.status(404).json({ msg: error.message });
  }
};

export const createTable = async (req, res) => {
  const { number } = req.body;
  try {
    const table = await prisma.table.create({
      data: { number },
    });
    res.status(201).json(table);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const updateTableStatus = async (req, res) => {
  const { status } = req.body; // available, occupied, reserved
  try {
    const table = await prisma.table.update({
      where: { id: Number(req.params.id) },
      data: { status },
    });
    res.status(200).json(table);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const deleteTable = async (req, res) => {
  try {
    const table = await prisma.table.delete({
      where: { id: Number(req.params.id) },
    });
    res.status(200).json(table);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};
