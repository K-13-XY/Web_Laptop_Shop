import React, { useState, useEffect } from 'react';
import { fetchUsers, createUser, updateUser, toggleUserLock } from '../../services/adminUserService';

const UserManager = () => {
    const [users, setUsers] = useState([]);
    const [totalPages, setTotalPages] = useState(0);
    const [page, setPage] = useState(0);
    const [size] = useState(10);
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('');
    const [lockFilter, setLockFilter] = useState('');
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        fullName: '',
        phone: '',
        address: '',
        role: 'CUSTOMER'
    });

    const loadUsers = async () => {
        try {
            setLoading(true);
            setError('');
            const data = await fetchUsers(page, size, search, roleFilter, lockFilter);
            setUsers(data.content);
            setTotalPages(data.totalPages);
        } catch (err) {
            setError(err.response?.data?.message || 'Có lỗi xảy ra khi tải danh sách người dùng.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
    }, [page, roleFilter, lockFilter]); // Re-fetch when these change

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(0); // Reset to first page
        loadUsers();
    };

    const handleOpenModal = (user = null) => {
        if (user) {
            setEditingUser(user);
            setFormData({
                email: user.email,
                password: '', // Don't show password
                fullName: user.fullName,
                phone: user.phone || '',
                address: user.address || '',
                role: user.role
            });
        } else {
            setEditingUser(null);
            setFormData({
                email: '',
                password: '',
                fullName: '',
                phone: '',
                address: '',
                role: 'CUSTOMER'
            });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingUser(null);
        setError('');
    };

    const handleFormChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSaveUser = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError('');
            if (editingUser) {
                // Update
                const updateData = {
                    fullName: formData.fullName,
                    phone: formData.phone,
                    address: formData.address,
                    role: formData.role
                };
                await updateUser(editingUser.id, updateData);
                setSuccessMsg('Cập nhật người dùng thành công!');
            } else {
                // Create
                await createUser(formData);
                setSuccessMsg('Tạo người dùng thành công!');
            }
            handleCloseModal();
            loadUsers();
            setTimeout(() => setSuccessMsg(''), 3000);
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Lưu thất bại.');
        } finally {
            setLoading(false);
        }
    };

    const handleToggleLock = async (user) => {
        // Prevent locking oneself if possible. (Assuming current user info is available, but for now just basic confirmation)
        if (!window.confirm(`Bạn có chắc muốn ${user.isLocked ? 'mở khóa' : 'khóa'} tài khoản ${user.email}?`)) {
            return;
        }
        try {
            setLoading(true);
            await toggleUserLock(user.id);
            setSuccessMsg(`Đã ${user.isLocked ? 'mở khóa' : 'khóa'} tài khoản thành công!`);
            loadUsers();
            setTimeout(() => setSuccessMsg(''), 3000);
        } catch (err) {
            setError('Không thể thay đổi trạng thái tài khoản.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Quản lý người dùng</h1>
                    <button 
                        onClick={() => handleOpenModal()}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                    >
                        + Tạo mới
                    </button>
                </div>

                {/* Notifications */}
                {successMsg && <div className="mb-4 p-3 bg-green-100 text-green-700 rounded">{successMsg}</div>}
                {error && !isModalOpen && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}

                {/* Filters */}
                <form onSubmit={handleSearch} className="flex flex-wrap gap-4 mb-6">
                    <input 
                        type="text" 
                        placeholder="Tìm kiếm tên, email..." 
                        className="border p-2 rounded flex-1"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <select 
                        className="border p-2 rounded"
                        value={roleFilter}
                        onChange={(e) => { setRoleFilter(e.target.value); setPage(0); }}
                    >
                        <option value="">Tất cả vai trò</option>
                        <option value="CUSTOMER">Customer</option>
                        <option value="ADMIN">Admin</option>
                    </select>
                    <select 
                        className="border p-2 rounded"
                        value={lockFilter}
                        onChange={(e) => { setLockFilter(e.target.value); setPage(0); }}
                    >
                        <option value="">Tất cả trạng thái</option>
                        <option value="false">Đang hoạt động</option>
                        <option value="true">Bị khóa</option>
                    </select>
                    <button type="submit" className="bg-gray-800 text-white px-4 py-2 rounded">Tìm kiếm</button>
                </form>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-100 text-gray-700">
                                <th className="p-3 border-b">ID</th>
                                <th className="p-3 border-b">Họ Tên</th>
                                <th className="p-3 border-b">Email</th>
                                <th className="p-3 border-b">Vai trò</th>
                                <th className="p-3 border-b">Trạng thái</th>
                                <th className="p-3 border-b text-center">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && users.length === 0 ? (
                                <tr><td colSpan="6" className="text-center p-4">Đang tải...</td></tr>
                            ) : users.map(user => (
                                <tr key={user.id} className="border-b hover:bg-gray-50">
                                    <td className="p-3">{user.id}</td>
                                    <td className="p-3 font-medium">{user.fullName}</td>
                                    <td className="p-3">{user.email}</td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 text-xs rounded-full ${user.role === 'ADMIN' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 text-xs rounded-full ${user.isLocked ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                            {user.isLocked ? 'Bị khóa' : 'Hoạt động'}
                                        </span>
                                    </td>
                                    <td className="p-3 text-center space-x-2">
                                        <button 
                                            onClick={() => handleOpenModal(user)}
                                            className="text-blue-600 hover:underline"
                                            disabled={loading}
                                        >
                                            Sửa
                                        </button>
                                        <button 
                                            onClick={() => handleToggleLock(user)}
                                            className={`${user.isLocked ? 'text-green-600' : 'text-red-600'} hover:underline`}
                                            disabled={loading}
                                        >
                                            {user.isLocked ? 'Mở khóa' : 'Khóa'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {!loading && users.length === 0 && (
                                <tr><td colSpan="6" className="text-center p-4 text-gray-500">Không tìm thấy người dùng nào.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex justify-center mt-6 space-x-2">
                        <button 
                            disabled={page === 0 || loading}
                            onClick={() => setPage(page - 1)}
                            className="px-3 py-1 border rounded disabled:opacity-50"
                        >
                            Trước
                        </button>
                        <span className="px-3 py-1 text-gray-700">Trang {page + 1} / {totalPages}</span>
                        <button 
                            disabled={page >= totalPages - 1 || loading}
                            onClick={() => setPage(page + 1)}
                            className="px-3 py-1 border rounded disabled:opacity-50"
                        >
                            Sau
                        </button>
                    </div>
                )}
            </div>

            {/* Modal Form */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                        <div className="flex justify-between items-center p-4 border-b">
                            <h2 className="text-xl font-semibold">{editingUser ? 'Sửa thông tin' : 'Tạo người dùng mới'}</h2>
                            <button onClick={handleCloseModal} className="text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
                        </div>
                        <form onSubmit={handleSaveUser} className="p-4 space-y-4">
                            {error && isModalOpen && <div className="p-2 bg-red-100 text-red-700 text-sm rounded">{error}</div>}
                            
                            <div>
                                <label className="block text-sm font-medium mb-1">Email <span className="text-red-500">*</span></label>
                                <input 
                                    type="email" name="email" required
                                    disabled={!!editingUser} // Cannot edit email
                                    value={formData.email} onChange={handleFormChange}
                                    className="w-full border p-2 rounded disabled:bg-gray-100"
                                />
                            </div>

                            {!editingUser && (
                                <div>
                                    <label className="block text-sm font-medium mb-1">Mật khẩu <span className="text-red-500">*</span></label>
                                    <input 
                                        type="password" name="password" required={!editingUser}
                                        value={formData.password} onChange={handleFormChange}
                                        className="w-full border p-2 rounded"
                                    />
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium mb-1">Họ Tên <span className="text-red-500">*</span></label>
                                <input 
                                    type="text" name="fullName" required
                                    value={formData.fullName} onChange={handleFormChange}
                                    className="w-full border p-2 rounded"
                                />
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium mb-1">Số điện thoại</label>
                                    <input 
                                        type="text" name="phone"
                                        value={formData.phone} onChange={handleFormChange}
                                        className="w-full border p-2 rounded"
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm font-medium mb-1">Vai trò</label>
                                    <select 
                                        name="role" 
                                        value={formData.role} onChange={handleFormChange}
                                        className="w-full border p-2 rounded"
                                    >
                                        <option value="CUSTOMER">Customer</option>
                                        <option value="ADMIN">Admin</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Địa chỉ</label>
                                <textarea 
                                    name="address" rows="2"
                                    value={formData.address} onChange={handleFormChange}
                                    className="w-full border p-2 rounded"
                                ></textarea>
                            </div>

                            <div className="flex justify-end space-x-3 pt-4 border-t">
                                <button type="button" onClick={handleCloseModal} className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-50">
                                    Hủy
                                </button>
                                <button type="submit" disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50">
                                    {loading ? 'Đang lưu...' : 'Lưu lại'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserManager;
