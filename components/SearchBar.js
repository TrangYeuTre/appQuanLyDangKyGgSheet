import { useRef } from "react";
import { FaSearch } from "react-icons/fa";

export default function SearchBar({ getKey }) {
  const keyRef = useRef();
  const ordinalNumberRef = useRef();
  const getKeyHandler = (e) => {
    e.preventDefault();
    getKey(keyRef.current.value || "");
  };
  const clearKeyHandler = () => {
    getKey(null);
    keyRef.current.value = "";
  };
  const gotToOrdinalNumber = () => {
    const ordinalNumber = +ordinalNumberRef.current.value || 0;
    let idScrollTo = 0;
    if (ordinalNumber > 2) idScrollTo = ordinalNumber - 2;
    const ele = document.getElementById(`user-ordinal-number-${idScrollTo}`);
    if (ele) ele.scrollIntoView();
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
      </div>
      <div className="w-4/6 flex flex-row shrink-0 gap-2 items-center">
        <input
          className=" p-2 rounded-lg text-gray-800 text-base max-w-20"
          type="text"
          minLength={2}
          ref={ordinalNumberRef}
          placeholder="Số thứ tự..."
        />
        <button
          className="btn btn-sub w-1/6"
          type="button"
          onClick={gotToOrdinalNumber}
        >
          Đi
        </button>
      </div>
    </form>
  );
}
