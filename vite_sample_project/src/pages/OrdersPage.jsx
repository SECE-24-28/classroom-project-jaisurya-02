const orders = [
  { id: 'ORD-1001', date: '2024-12-01', total: 430, items: 3, status: 'Delivered' },
  { id: 'ORD-1002', date: '2024-12-04', total: 180, items: 1, status: 'Shipped' },
  { id: 'ORD-1003', date: '2024-12-07', total: 260, items: 2, status: 'Processing' },
];

const OrdersPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Previous Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white p-4 rounded-lg shadow border border-gray-200">
            <div className="flex justify-between items-center mb-2">
              <div>
                <p className="text-lg font-semibold">{order.id}</p>
                <p className="text-sm text-gray-500">{order.date}</p>
              </div>
              <span className="text-sm px-3 py-1 rounded-full bg-gray-100 text-gray-700">{order.status}</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <p>Items: {order.items}</p>
              <p className="font-semibold">Total: Rs.{order.total}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
