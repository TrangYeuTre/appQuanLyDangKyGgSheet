import "@/styles/globals.css";
import store from "@/store/store";
import { Provider } from "react-redux";
import HomeDirection from "@/components/General/HomeButton";

export default function App({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <HomeDirection />
      <Component {...pageProps} />
    </Provider>
  );
}
