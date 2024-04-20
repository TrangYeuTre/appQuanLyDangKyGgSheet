export default function BarUpdateUsersGhost() {
  return (
    <div className="flex-horizental opacity-0 pointer-events-none my-16">
      <div className="flex-vertical">
        <p>Cập nhật người đăng kí</p>
        <p className="text-xs italic text-pink-100">RecentUpdate:</p>
        <p className="text-xs italic text-red-400">
          Chú ý: sau khi thao tác với users bên dưới, muốn lưu lại phải bấm nút
          Cập Nhật Thay Đổi !!!
        </p>
      </div>

      <button className="btn btn-main !w-1/3" type="button" onClick={() => {}}>
        Cập nhật
      </button>
    </div>
  );
}
