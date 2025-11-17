// src/pages/Family/FamilyPage.tsx
import { useState, useEffect } from 'react';
import './FamilyPage.css';

interface FamilyMember {
  id: number;
  name: string;
  age: number;
  relation: string;
}

const FamilyPage = () => {
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [newMember, setNewMember] = useState<Partial<FamilyMember>>({});

  useEffect(() => {
    // Giả lập dữ liệu ban đầu
    setMembers([
      { id: 1, name: 'Nguyễn Văn A', age: 45, relation: 'Cha' },
      { id: 2, name: 'Trần Thị B', age: 42, relation: 'Mẹ' },
      { id: 3, name: 'Nguyễn Văn C', age: 18, relation: 'Con trai' },
    ]);
  }, []);

  const handleAddMember = () => {
    if (!newMember.name || !newMember.age || !newMember.relation) return;
    const member: FamilyMember = {
      id: Date.now(),
      name: newMember.name,
      age: Number(newMember.age),
      relation: newMember.relation,
    };
    setMembers([...members, member]);
    setNewMember({});
  };

  const handleDelete = (id: number) => {
    setMembers(members.filter(m => m.id !== id));
  };

  return (
    <div className="family-container">
      <h1>👨‍👩‍👧‍👦 Quản lý gia đình</h1>

      <div className="add-member-form">
        <input
          type="text"
          placeholder="Tên thành viên"
          value={newMember.name || ''}
          onChange={e => setNewMember({ ...newMember, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Tuổi"
          value={newMember.age || ''}
          onChange={e => setNewMember({ ...newMember, age: Number(e.target.value) })}
        />
        <input
          type="text"
          placeholder="Quan hệ"
          value={newMember.relation || ''}
          onChange={e => setNewMember({ ...newMember, relation: e.target.value })}
        />
        <button onClick={handleAddMember}>➕ Thêm</button>
      </div>

      <table className="family-table">
        <thead>
          <tr>
            <th>Tên</th>
            <th>Tuổi</th>
            <th>Quan hệ</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {members.map(member => (
            <tr key={member.id}>
              <td>{member.name}</td>
              <td>{member.age}</td>
              <td>{member.relation}</td>
              <td>
                <button className="delete-btn" onClick={() => handleDelete(member.id)}>
                  ❌ Xóa
                </button>
              </td>
            </tr>
          ))}
          {members.length === 0 && (
            <tr>
              <td colSpan={4} className="no-data">
                Chưa có thành viên nào
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default FamilyPage;
