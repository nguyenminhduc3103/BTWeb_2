interface SearchFormProps {
  onChangeValue: (value: string) => void;
}

//BUỚC 3: TẠO COMPONENT TÌM KIẾM
export default function SearchForm({ onChangeValue }: SearchFormProps) {
  return (
    <div className="search-form">
      <input
        type="text"
        placeholder="Tìm theo name, username..."
        onChange={(e) => onChangeValue(e.target.value)}
      />
    </div>
  );
}
