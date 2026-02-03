import React from "react";
import CakeContainer from "./components/CakeContainer";
import { Provider } from "react-redux";
import store from "./redux/Store";
import HooksCakeConatiner from "./components/HooksCakeConatiner";
import IceCreamContainer from "./components/IceCreamContainer";

const App = () => {
  return (
    <Provider store={store}>
      <div>
        <HooksCakeConatiner/>
        <IceCreamContainer/>
      </div>
    </Provider>
  );
};

export default App;
