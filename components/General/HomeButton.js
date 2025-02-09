import { useRouter } from "next/router";
export default function HomeDirection() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="btn-shape btn-shape-main !w-fit fixed z-50 top-10 right-10
    text-xl"
      onClick={() => {
        router.replace("/");
      }}
    >
      🏠
    </button>
  );
}
