import Card from "../UI/Card";
import axios from "axios";
import { useState } from "react";
import FetchButton from "../UI/FetchButton";

export default function UpdateSqlDatabaseManage() {
  const [loading, setLoading] = useState({
    clients: false,
    courses: false,
    courseMembers: false,
  });

  const syncCLients = async () => {
    try {
      setLoading((state) => {
        return { ...state, clients: true };
      });
      const repsonse = await axios.get("/api/sync-clients");
      console.log(repsonse.data);
    } catch (err) {
      console.log(err);
    } finally {
      resetLoading();
    }
  };
  const syncCourses = async () => {
    try {
      setLoading((state) => {
        return { ...state, courses: true };
      });
      const repsonse = await axios.get("/api/sync-courses");
      console.log(repsonse.data);
    } catch (err) {
      console.log(err);
    } finally {
      resetLoading();
    }
  };

  const resetLoading = () => {
    setLoading({
      clients: false,
      courses: false,
      courseMembers: false,
    });
  };
  return (
    <div className="manage-wrapper">
      <Card>
        <div className="flex flex-row flex-wrap w-full justify-between items-center gap-4">
          <p className="text-yellow-50 italic">
            Đồng bộ dataStore với bảng clients và bảng courseMembers.
          </p>
          <FetchButton
            onClickAction={syncCLients}
            loading={loading.clients}
            defaultTitle="🦄 Tải và đồng bộ clients và courseMembers 🦄"
          />
        </div>
      </Card>
      <hr />
      <Card>
        <div className="flex flex-row flex-wrap w-full justify-between items-center">
          <p className="text-yellow-50 italic">
            🦄 Đồng bộ dataStore với bảng courses. 🦄
          </p>
          <FetchButton
            onClickAction={syncCourses}
            loading={loading.courses}
            defaultTitle="🦄 Tải và đồng bộ courses 🦄"
          />
        </div>
      </Card>
      <hr />
    </div>
  );
}
