export default function UsersListTool({ doSort, doFilter }) {
  return (
    <div className="flex-horizental">
      <label>Sort: </label>
      <button
        className="btn-small btn-sub"
        onClick={() => {
          doSort("Tên A-Z");
        }}
      >
        Tên A-Z
      </button>
      <button
        className="btn-small btn-sub"
        onClick={() => {
          doSort("Tên Z-A");
        }}
      >
        Tên Z-A
      </button>
      <button
        className="btn-small btn-sub"
        onClick={() => {
          doSort("STT tăng");
        }}
      >
        STT tăng
      </button>
      <button
        className="btn-small btn-sub"
        onClick={() => {
          doSort("STT giảm");
        }}
      >
        STT giảm
      </button>
      <label>Filter: </label>
      <button
        className="btn-small btn-sub"
        onClick={() => {
          doFilter("unpaid");
        }}
      >
        Chưa đóng tiền
      </button>
      <button
        className="btn-small btn-sub"
        onClick={() => {
          doFilter("paid");
        }}
      >
        Đã đóng tiền
      </button>
      <button
        className="btn-small btn-sub"
        onClick={() => {
          doFilter("invitation");
        }}
      >
        Đã thông báo
      </button>
      <button
        className="btn-small btn-sub"
        onClick={() => {
          doFilter("zalo");
        }}
      >
        Đã vào zalo
      </button>
    </div>
  );
}
