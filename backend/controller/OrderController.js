import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const getOrders = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        table: true,
        items: { include: { product: true } },
      },
    });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await prisma.order.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        table: true,
        items: { include: { product: true } },
      },
    });
    res.status(200).json(order);
  } catch (error) {
    res.status(404).json({ msg: error.message });
  }
};

export const createOrder = async (req, res) => {
  const { tableId, items } = req.body; // items = [{ productId, quantity, price }]
  try {
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const order = await prisma.order.create({
      data: {
        tableId,
        total,
        items: {
          create: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            price: i.price,
          })),
        },
      },
      include: {
        items: { include: { product: true } },
      },
    });

    await prisma.table.update({
      where: { id: tableId },
      data: { status: 'occupied' },
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  const { status } = req.body; // pending, paid, canceled
  try {
    const order = await prisma.order.update({
      where: { id: Number(req.params.id) },
      data: { status },
    });

    if (status === 'paid' || status === 'canceled') {
      await prisma.table.update({
        where: { id: order.tableId },
        data: { status: 'available' },
      });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};
