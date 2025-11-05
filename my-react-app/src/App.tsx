import { useState } from 'react'
import SearchForm from './components/SearchForm'
import AddUser from './components/AddUser'
import ResultTable from './components/ResultTable'
import './App.css'

//BƯỚC 2: TẠO COMPONENT CHÍNH CỦA ỨNG DỤNG, TỔ CHỨC CÁC COMPONENT CON
export default function App() {
  const [kw, setKeyword] = useState('')
  const [newUser, setNewUser] = useState<any>(null)

  return (
    <div style={{ padding: '20px' }}>
      <h1>Quản lý người dùng</h1>
      <SearchForm onChangeValue={setKeyword} />
      <AddUser onAdd={setNewUser} />
      <ResultTable keyword={kw} user={newUser} onAdded={() => setNewUser(null)} />
    </div>
  )
}
