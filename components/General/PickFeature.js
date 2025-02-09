import Card from "../UI/Card";
import { useRouter } from "next/router";

export default function PickFeature() {
  const router = useRouter();
  return (
    <div className="manage-wrapper">
      <Card>
        <ul className="flex flex-col flex-1 gap-8">
          <li
            onClick={() => {
              router.replace("/current-courses");
            }}
            className="btn-shape btn-shape-main"
          >
            ✅✅✅ Khóa học đang diễn ra ✅✅✅
          </li>
          <li
            onClick={() => {
              router.replace("/update-sql-database");
            }}
            className="btn-shape btn-shape-video"
          >
            💿💿💿 Cập nhật sql database 💿💿💿
          </li>
        </ul>
      </Card>
    </div>
  );
}
