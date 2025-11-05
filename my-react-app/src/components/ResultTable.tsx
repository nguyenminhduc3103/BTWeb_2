import { useEffect, useState } from "react";

interface ResultTableProps {
  keyword: string;
  user: any;
  onAdded: () => void;
}

//BUỚC 4: TẠO COMPONENT HIỂN THỊ BẢNG KẾT QUẢ
export default function ResultTable({ keyword, user, onAdded }: ResultTableProps) {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<any>(null);

  // Fetch dữ liệu 1 lần
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  // Thêm người dùng mới khi user thay đổi
  useEffect(() => {
    if (user) {
      setUsers((prev) => [...prev, { ...user, id: prev.length + 1 }]);
      onAdded();
    }
  }, [user]);

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(keyword.toLowerCase()) ||
      u.username.toLowerCase().includes(keyword.toLowerCase())
  );

  //BƯỚC 7: CHỨC NĂNG XÓA NGƯỜI DÙNG
  function removeUser(id: number) {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }

  //BƯỚC 6: CHỨC NĂNG SỬA NGƯỜI DÙNG
  function editUser(u: any) {
    setEditing({ ...u, address: { ...u.address } });
  }

  function handleEditChange(field: string, value: string) {
    if (["street", "suite", "city"].includes(field)) {
      setEditing({
        ...editing,
        address: { ...editing.address, [field]: value },
      });
    } else {
      setEditing({ ...editing, [field]: value });
    }
  }

  function saveUser() {
    setUsers((prev) => prev.map((u) => (u.id === editing.id ? editing : u)));
    setEditing(null);
  }

  if (loading) return <p>Đang tải dữ liệu...</p>;

  return (
    <div className="result-table">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>City</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.address.city}</td>
              <td>
                <button onClick={() => editUser(u)}>Sửa</button>
                <button onClick={() => removeUser(u.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editing && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h4>Sửa người dùng</h4>
            <label>Name:</label>
            <input
              type="text"
              value={editing.name}
              onChange={(e) => handleEditChange("name", e.target.value)}
            />
            <label>Username:</label>
            <input
              type="text"
              value={editing.username}
              onChange={(e) => handleEditChange("username", e.target.value)}
            />
            <label>City:</label>
            <input
              type="text"
              value={editing.address.city}
              onChange={(e) => handleEditChange("city", e.target.value)}
            />

            <div className="modal-buttons">
              <button onClick={saveUser}>Lưu</button>
              <button onClick={() => setEditing(null)}>Hủy</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
