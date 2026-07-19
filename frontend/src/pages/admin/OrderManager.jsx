import React, { useState, useEffect } from 'react';
import { fetchOrders, updateOrder, createOrder } from '../../services/adminOrderService';

const OrderManager = () => {
    const [orders, setOrders] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [phoneFilter, setPhoneFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [paymentStatusFilter, setPaymentStatusFilter] = useState('');

    // Modal Edit/View
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [currentOrder, setCurrentOrder] = useState(null);
    const [editForm, setEditForm] = useState({ status: '', paymentStatus: '', notes: '' });

    // Modal Create
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [createForm, setCreateForm] = useState({
        userId: '',
        shippingAddress: '',
        phoneReceiver: '',
        notes: '',
        paymentMethod: 'COD',
        items: []
    });
    const [newItem, setNewItem] = useState({ laptopId: '', quantity: 1 });

    const loadOrders = async () => {
        try {
            const data = await fetchOrders(page, 10, phoneFilter, statusFilter, paymentStatusFilter);
            setOrders(data?.content || []);
            setTotalPages(data?.totalPages || 0);
        } catch (error) {
            console.error("Failed to fetch orders", error);
        }
    };

    useEffect(() => {
        loadOrders();
    }, [page, statusFilter, paymentStatusFilter]);

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(0);
        loadOrders();
    };

    const openEditModal = (order) => {
        setCurrentOrder(order);
        setEditForm({
            status: order.status,
            paymentStatus: order.paymentStatus,
            notes: order.notes || ''
        });
        setIsEditModalOpen(true);
    };

    const handleUpdateOrder = async (e) => {
        e.preventDefault();
        try {
            await updateOrder(currentOrder.id, editForm);
            setIsEditModalOpen(false);
            loadOrders();
            alert("Cập nhật đơn hàng thành công!");
        } catch (error) {
            console.error("Failed to update order", error);
            alert("Lỗi khi cập nhật đơn hàng.");
        }
    };

    const handleAddItemToCreateForm = () => {
        if (!newItem.laptopId || newItem.quantity < 1) return;
        setCreateForm({
            ...createForm,
            items: [...createForm.items, { ...newItem }]
        });
        setNewItem({ laptopId: '', quantity: 1 });
    };

    const handleRemoveItem = (index) => {
        const newItems = [...createForm.items];
        newItems.splice(index, 1);
        setCreateForm({ ...createForm, items: newItems });
    };

    const handleCreateOrder = async (e) => {
        e.preventDefault();
        try {
            if (createForm.items.length === 0) {
                alert("Đơn hàng phải có ít nhất 1 sản phẩm.");
                return;
            }
            await createOrder(createForm);
            setIsCreateModalOpen(false);
            setCreateForm({ userId: '', shippingAddress: '', phoneReceiver: '', notes: '', paymentMethod: 'COD', items: [] });
            setPage(0);
            loadOrders();
            alert("Tạo đơn hàng thành công!");
        } catch (error) {
            console.error("Failed to create order", error);
            alert("Lỗi khi tạo đơn hàng. Hãy chắc chắn ID User và ID Laptop là hợp lệ.");
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Quản lý Đơn hàng</h1>

            <div className="flex flex-col md:flex-row justify-between mb-4 gap-4">
                <form onSubmit={handleSearch} className="flex gap-2">
                    <input 
                        type="text" 
                        placeholder="Tìm theo SĐT..." 
                        className="border p-2 rounded"
                        value={phoneFilter}
                        onChange={(e) => setPhoneFilter(e.target.value)}
                    />
                    <select 
                        className="border p-2 rounded" 
                        value={statusFilter} 
                        onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }}
                    >
                        <option value="">Tất cả Trạng thái</option>
                        <option value="PENDING">PENDING</option>
                        <option value="PROCESSING">PROCESSING</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                    </select>
                    <select 
                        className="border p-2 rounded" 
                        value={paymentStatusFilter} 
                        onChange={(e) => { setPaymentStatusFilter(e.target.value); setPage(0); }}
                    >
                        <option value="">Tất cả Thanh toán</option>
                        <option value="UNPAID">UNPAID</option>
                        <option value="PAID">PAID</option>
                    </select>
                    <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Lọc</button>
                </form>

                <button 
                    onClick={() => setIsCreateModalOpen(true)}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                    + Tạo đơn hàng
                </button>
            </div>

            <div className="bg-white shadow rounded-lg overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 border-b">ID</th>
                            <th className="p-3 border-b">Khách hàng</th>
                            <th className="p-3 border-b">Tổng tiền</th>
                            <th className="p-3 border-b">Trạng thái</th>
                            <th className="p-3 border-b">Thanh toán</th>
                            <th className="p-3 border-b">Ngày tạo</th>
                            <th className="p-3 border-b">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {(orders || []).map(order => (
                            <tr key={order.id} className="hover:bg-gray-50">
                                <td className="p-3 border-b">#{order.id}</td>
                                <td className="p-3 border-b">{order.user?.fullName} <br/><span className="text-sm text-gray-500">{order.phoneReceiver}</span></td>
                                <td className="p-3 border-b text-red-600 font-bold">{order.totalAmount.toLocaleString()} đ</td>
                                <td className="p-3 border-b">
                                    <span className={`px-2 py-1 rounded text-xs font-semibold 
                                        ${order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' : 
                                          order.status === 'CANCELLED' ? 'bg-red-100 text-red-800' : 
                                          'bg-blue-100 text-blue-800'}`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="p-3 border-b">
                                    <span className={`px-2 py-1 rounded text-xs font-semibold 
                                        ${order.paymentStatus === 'PAID' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {order.paymentStatus}
                                    </span>
                                </td>
                                <td className="p-3 border-b">{new Date(order.createdAt).toLocaleDateString()}</td>
                                <td className="p-3 border-b">
                                    <button 
                                        onClick={() => openEditModal(order)}
                                        className="text-indigo-600 hover:text-indigo-900 underline"
                                    >
                                        Chi tiết
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {(!orders || orders.length === 0) && (
                            <tr>
                                <td colSpan="7" className="p-4 text-center text-gray-500">Không tìm thấy đơn hàng nào.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="flex justify-between items-center mt-4">
                <button 
                    disabled={page === 0} 
                    onClick={() => setPage(page - 1)}
                    className="px-4 py-2 border rounded bg-white disabled:opacity-50"
                >Trang trước</button>
                <span>Trang {page + 1} / {totalPages || 1}</span>
                <button 
                    disabled={page >= totalPages - 1} 
                    onClick={() => setPage(page + 1)}
                    className="px-4 py-2 border rounded bg-white disabled:opacity-50"
                >Trang sau</button>
            </div>

            {/* Modal Chi tiết & Cập nhật */}
            {isEditModalOpen && currentOrder && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b">
                            <h2 className="text-xl font-bold">Chi tiết đơn hàng #{currentOrder.id}</h2>
                        </div>
                        <div className="p-6">
                            <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                                <div>
                                    <p><strong>Khách hàng:</strong> {currentOrder.user?.fullName} ({currentOrder.user?.email})</p>
                                    <p><strong>Người nhận:</strong> {currentOrder.phoneReceiver}</p>
                                </div>
                                <div>
                                    <p><strong>Địa chỉ:</strong> {currentOrder.shippingAddress}</p>
                                    <p><strong>PT Thanh toán:</strong> {currentOrder.paymentMethod}</p>
                                </div>
                            </div>

                            <h3 className="font-bold mb-2">Danh sách sản phẩm</h3>
                            <div className="border rounded-lg overflow-hidden mb-6">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="p-2 border-b">Sản phẩm</th>
                                            <th className="p-2 border-b">SL</th>
                                            <th className="p-2 border-b">Đơn giá</th>
                                            <th className="p-2 border-b">Thành tiền</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {currentOrder.orderItems?.map(item => (
                                            <tr key={item.id}>
                                                <td className="p-2 border-b">{item.product?.name}</td>
                                                <td className="p-2 border-b">{item.quantity}</td>
                                                <td className="p-2 border-b text-red-600">{(item.price).toLocaleString()} đ</td>
                                                <td className="p-2 border-b font-bold text-red-600">{(item.price * item.quantity).toLocaleString()} đ</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <form onSubmit={handleUpdateOrder}>
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Trạng thái giao hàng</label>
                                        <select 
                                            className="mt-1 block w-full border rounded-md shadow-sm p-2"
                                            value={editForm.status}
                                            onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                                        >
                                            <option value="PENDING">PENDING</option>
                                            <option value="PROCESSING">PROCESSING</option>
                                            <option value="SHIPPED">SHIPPED</option>
                                            <option value="DELIVERED">DELIVERED</option>
                                            <option value="CANCELLED">CANCELLED</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Trạng thái thanh toán</label>
                                        <select 
                                            className="mt-1 block w-full border rounded-md shadow-sm p-2"
                                            value={editForm.paymentStatus}
                                            onChange={(e) => setEditForm({...editForm, paymentStatus: e.target.value})}
                                        >
                                            <option value="UNPAID">UNPAID</option>
                                            <option value="PAID">PAID</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700">Ghi chú</label>
                                    <textarea 
                                        className="mt-1 block w-full border rounded-md shadow-sm p-2"
                                        rows="3"
                                        value={editForm.notes}
                                        onChange={(e) => setEditForm({...editForm, notes: e.target.value})}
                                    ></textarea>
                                </div>
                                <div className="flex justify-end gap-2">
                                    <button type="button" onClick={() => setIsEditModalOpen(false)} className="px-4 py-2 border rounded text-gray-700 hover:bg-gray-50">Hủy</button>
                                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Lưu thay đổi</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Tạo mới */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b">
                            <h2 className="text-xl font-bold">Tạo đơn hàng mới (POS)</h2>
                        </div>
                        <div className="p-6">
                            <form onSubmit={handleCreateOrder}>
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">ID Khách hàng (User ID)</label>
                                        <input required type="number" className="mt-1 block w-full border p-2 rounded" 
                                            value={createForm.userId} onChange={(e) => setCreateForm({...createForm, userId: e.target.value})} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">SĐT Người nhận</label>
                                        <input required type="text" className="mt-1 block w-full border p-2 rounded" 
                                            value={createForm.phoneReceiver} onChange={(e) => setCreateForm({...createForm, phoneReceiver: e.target.value})} />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-gray-700">Địa chỉ giao hàng</label>
                                        <input required type="text" className="mt-1 block w-full border p-2 rounded" 
                                            value={createForm.shippingAddress} onChange={(e) => setCreateForm({...createForm, shippingAddress: e.target.value})} />
                                    </div>
                                </div>

                                <div className="mb-4 bg-gray-50 p-4 rounded border">
                                    <h3 className="font-bold mb-2">Thêm sản phẩm</h3>
                                    <div className="flex gap-2 mb-2">
                                        <input type="number" placeholder="ID Laptop" className="border p-2 rounded flex-1" 
                                            value={newItem.laptopId} onChange={(e) => setNewItem({...newItem, laptopId: e.target.value})} />
                                        <input type="number" placeholder="Số lượng" min="1" className="border p-2 rounded w-24" 
                                            value={newItem.quantity} onChange={(e) => setNewItem({...newItem, quantity: e.target.value})} />
                                        <button type="button" onClick={handleAddItemToCreateForm} className="bg-indigo-600 text-white px-4 rounded hover:bg-indigo-700">Thêm</button>
                                    </div>
                                    <ul className="text-sm">
                                        {createForm.items.map((item, idx) => (
                                            <li key={idx} className="flex justify-between py-1 border-b">
                                                <span>Laptop ID: {item.laptopId} - Số lượng: {item.quantity}</span>
                                                <button type="button" onClick={() => handleRemoveItem(idx)} className="text-red-500 hover:underline">Xóa</button>
                                            </li>
                                        ))}
                                        {createForm.items.length === 0 && <span className="text-gray-400">Chưa có sản phẩm nào</span>}
                                    </ul>
                                </div>

                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700">Ghi chú đơn hàng</label>
                                    <textarea className="mt-1 block w-full border rounded-md p-2" rows="2"
                                        value={createForm.notes} onChange={(e) => setCreateForm({...createForm, notes: e.target.value})}></textarea>
                                </div>

                                <div className="flex justify-end gap-2">
                                    <button type="button" onClick={() => setIsCreateModalOpen(false)} className="px-4 py-2 border rounded text-gray-700 hover:bg-gray-50">Hủy</button>
                                    <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Tạo đơn hàng</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OrderManager;
