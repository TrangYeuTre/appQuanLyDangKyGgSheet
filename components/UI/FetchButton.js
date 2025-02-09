import Image from "next/image";

export default function FetchButton({
  defaultTitle = "",
  loading = false,
  onClickAction,
}) {
  return (
    <button
      type="button"
      className="btn-shape btn-shape-submit w-fit !m-0"
      onClick={onClickAction}
    >
      {!loading ? (
        defaultTitle
      ) : (
        <Image src="/assets/loading.gif" alt="loading" width={50} height={50} />
      )}
    </button>
  );
}
