export default function ScrollToTop() {
  const scrollToTopHandler = () => {
    window.scrollTo(0, 0);
  };
  const scrollToBottomHandler = () => {
    document
      .getElementById("bottom-of-list-users")
      .scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <div
        onClick={scrollToTopHandler}
        className="fixed bottom-16 right-0 p-4 rounded-xl bg-red-800
    text-white hover:opacity-80 cursor-pointer z-40 uppercase text-xl"
      >
        top ⬆️
      </div>
      <div
        onClick={scrollToBottomHandler}
        className="fixed bottom-0 right-0 p-4 rounded-xl bg-purple-800
  text-white hover:opacity-80 cursor-pointer z-40 uppercase text-xl"
      >
        bottom 👇
      </div>
    </>
  );
}
