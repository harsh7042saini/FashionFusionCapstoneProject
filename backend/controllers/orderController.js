const Order = require("../models/Order");
const Product = require("../models/Product");

// CREATE NEW ORDER
const createOrder = async (req, res) => {
  const updatedProducts = [];

  try {
    const { customer, shippingAddress, items, paymentMethod } = req.body;

    if (
      !customer?.name ||
      !customer?.email ||
      !customer?.phone ||
      !shippingAddress?.address ||
      !shippingAddress?.city ||
      !shippingAddress?.state ||
      !shippingAddress?.pincode ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required order details",
      });
    }

    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const quantity = Number(item.quantity);

      if (!item.productId || !Number.isInteger(quantity) || quantity < 1) {
        throw new Error("Invalid product or quantity");
      }

      const product = await Product.findById(item.productId);

      if (!product) {
        throw new Error("A product in your cart no longer exists");
      }

      if (product.stock < quantity) {
        throw new Error(`Only ${product.stock} units available for ${product.name}`);
      }

      product.stock -= quantity;
      await product.save();

      updatedProducts.push({
        productId: product._id,
        quantity,
      });

      subtotal += product.price * quantity;

      orderItems.push({
        productId: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        size: item.size || "",
        quantity,
      });
    }

    const shipping = subtotal >= 1999 ? 0 : 99;

    const order = await Order.create({
      customer: {
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
      },
      shippingAddress,
      items: orderItems,
      subtotal,
      shipping,
      totalAmount: subtotal + shipping,
      paymentMethod: paymentMethod || "Cash on Delivery",
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    for (const item of updatedProducts) {
      try {
        await Product.findByIdAndUpdate(item.productId, {
          $inc: { stock: item.quantity },
        });
      } catch (restoreError) {
        console.error("Stock restoration failed:", restoreError.message);
      }
    }

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to place order",
    });
  }
};

// GET CUSTOMER ORDERS
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      "customer.email": req.user.email,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// CUSTOMER CANCEL OWN PENDING ORDER
const cancelMyOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      "customer.email": req.user.email,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (order.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending orders can be cancelled",
      });
    }

    // Restore product stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: item.quantity },
      });
    }

    order.status = "Cancelled";
    await order.save();

    return res.status(200).json({
      success: true,
      message: "Your order has been cancelled successfully",
      order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ADMIN: GET ALL ORDERS
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ADMIN: UPDATE ORDER STATUS
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (order.status === "Cancelled" && status !== "Cancelled") {
      return res.status(400).json({
        success: false,
        message: "A cancelled order cannot be reopened",
      });
    }

    if (order.status === "Delivered" && status !== "Delivered") {
      return res.status(400).json({
        success: false,
        message: "A delivered order cannot be changed",
      });
    }

    // Restore stock if admin cancels the order
    if (status === "Cancelled" && order.status !== "Cancelled") {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.productId, {
          $inc: { stock: item.quantity },
        });
      }
    }

    order.status = status;
    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  cancelMyOrder,
  getAllOrders,
  updateOrderStatus,
};