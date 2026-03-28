// Order Service - Manage orders and tracking
const mockOrders = {
  user1: [
    {
      id: 'ORD-001',
      userId: 'user1',
      date: '2024-03-20',
      items: [
        { productId: 1, name: 'Wireless Headphones', price: 89.99, quantity: 1 },
        { productId: 2, name: 'USB-C Cable', price: 12.99, quantity: 2 }
      ],
      total: 115.97,
      status: 'delivered',
      shippingAddress: '123 Main St, City, State 12345',
      trackingNumber: 'TRACK123456',
      estimatedDelivery: '2024-03-25',
      actualDelivery: '2024-03-25',
      payment: {
        method: 'stripe',
        status: 'completed',
        transactionId: 'txn_2024001'
      },
      timeline: [
        { status: 'confirmed', date: '2024-03-20', time: '10:30 AM' },
        { status: 'processing', date: '2024-03-20', time: '2:45 PM' },
        { status: 'shipped', date: '2024-03-21', time: '8:15 AM' },
        { status: 'in_transit', date: '2024-03-22', time: '3:20 PM' },
        { status: 'delivered', date: '2024-03-25', time: '6:10 PM' }
      ]
    }
  ]
};

export const orderService = {
  // Create new order
  createOrder: async (userId, items, shippingAddress, paymentInfo) => {
    return new Promise(resolve => {
      setTimeout(() => {
        const orderId = `ORD-${Date.now()}`;
        const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        const newOrder = {
          id: orderId,
          userId,
          date: new Date().toISOString().split('T')[0],
          items,
          total,
          status: 'confirmed',
          shippingAddress,
          trackingNumber: `TRACK${Date.now()}`,
          estimatedDelivery: new Date(Date.now() + 5*24*60*60*1000).toISOString().split('T')[0],
          payment: { ...paymentInfo, status: 'completed' },
          timeline: [
            { status: 'confirmed', date: new Date().toISOString().split('T')[0], time: new Date().toLocaleTimeString() }
          ]
        };

        if (!mockOrders[userId]) {
          mockOrders[userId] = [];
        }
        mockOrders[userId].unshift(newOrder);
        resolve(newOrder);
      }, 500);
    });
  },

  // Get user orders
  getUserOrders: async (userId) => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(mockOrders[userId] || []);
      }, 300);
    });
  },

  // Get single order details
  getOrderDetails: async (orderId) => {
    return new Promise(resolve => {
      setTimeout(() => {
        for (const orders of Object.values(mockOrders)) {
          const order = orders.find(o => o.id === orderId);
          if (order) {
            resolve(order);
            return;
          }
        }
        resolve(null);
      }, 300);
    });
  },

  // Get order tracking
  getOrderTracking: async (orderId) => {
    return new Promise(resolve => {
      setTimeout(() => {
        for (const orders of Object.values(mockOrders)) {
          const order = orders.find(o => o.id === orderId);
          if (order) {
            resolve({
              orderId,
              trackingNumber: order.trackingNumber,
              status: order.status,
              timeline: order.timeline,
              estimatedDelivery: order.estimatedDelivery,
              lastUpdate: new Date().toISOString()
            });
            return;
          }
        }
        resolve(null);
      }, 300);
    });
  },

  // Update order status (for admin)
  updateOrderStatus: async (orderId, newStatus) => {
    return new Promise(resolve => {
      setTimeout(() => {
        for (const orders of Object.values(mockOrders)) {
          const order = orders.find(o => o.id === orderId);
          if (order) {
            order.status = newStatus;
            order.timeline.push({
              status: newStatus,
              date: new Date().toISOString().split('T')[0],
              time: new Date().toLocaleTimeString()
            });
            resolve(order);
            return;
          }
        }
        resolve(null);
      }, 300);
    });
  },

  // Cancel order
  cancelOrder: async (orderId) => {
    return new Promise(resolve => {
      setTimeout(() => {
        for (const orders of Object.values(mockOrders)) {
          const order = orders.find(o => o.id === orderId);
          if (order && ['confirmed', 'processing'].includes(order.status)) {
            order.status = 'cancelled';
            resolve({ success: true, order });
            return;
          }
        }
        resolve({ success: false, error: 'Cannot cancel this order' });
      }, 300);
    });
  },

  // Get all orders (admin)
  getAllOrders: async () => {
    return new Promise(resolve => {
      setTimeout(() => {
        const allOrders = [];
        for (const orders of Object.values(mockOrders)) {
          allOrders.push(...orders);
        }
        resolve(allOrders);
      }, 300);
    });
  },

  // Get order statistics
  getOrderStats: async () => {
    return new Promise(resolve => {
      setTimeout(() => {
        const allOrders = [];
        for (const orders of Object.values(mockOrders)) {
          allOrders.push(...orders);
        }
        
        resolve({
          totalOrders: allOrders.length,
          totalRevenue: allOrders.reduce((sum, o) => sum + o.total, 0),
          completed: allOrders.filter(o => o.status === 'delivered').length,
          pending: allOrders.filter(o => ['confirmed', 'processing'].includes(o.status)).length,
          cancelled: allOrders.filter(o => o.status === 'cancelled').length
        });
      }, 300);
    });
  }
};
