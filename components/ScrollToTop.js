export default function ScrollToTop() {
  const scrollToTopHandler = () => {
    window.scrollTo(0, 0);
  };
  return (
    <div
      onClick={scrollToTopHandler}
      className="fixed bottom-0 right-0 p-4 rounded-xl bg-red-800
    text-white hover:opacity-80 cursor-pointer z-40 uppercase text-xl"
    >
      top ⬆️
    </div>
  );
}
