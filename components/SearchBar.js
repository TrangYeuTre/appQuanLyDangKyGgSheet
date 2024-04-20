import { useRef } from "react";
import { FaSearch } from "react-icons/fa";

export default function SearchBar({ getKey }) {
  const keyRef = useRef();
  const getKeyHandler = (e) => {
    e.preventDefault();
    getKey(keyRef.current.value || "");
  };
  const clearKeyHandler = () => {
    getKey(null);
    keyRef.current.value = "";
  };
  return (
    <form
      onSubmit={getKeyHandler}
      className="flex flex-row flex-1 shrink-0 items-center gap-2"
    >
      <div className="w-4/6 flex flex-row shrink-0 gap-2 items-center">
        <FaSearch size={40} style={{ color: "green" }} />
        <input
          className="w-full p-2 rounded-lg text-gray-800 text-base"
          type="text"
          minLength={2}
          ref={keyRef}
          placeholder="Nội dung tìm kiếm..."
        />
      </div>
      <button className="btn btn-sub w-1/6" type="submit">
        Tìm
      </button>
      <button
        className="btn btn-sub w-1/6"
        type="button"
        onClick={clearKeyHandler}
      >
        Clear
      </button>
    </form>
  );
}
