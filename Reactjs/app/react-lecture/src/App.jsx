// import Parent from "./Props/Parent";
// import Parents from "./component/Parents";
// import CompA from "./Topic-3 Props drilling/CompA"
// import Home from "./Topic 4 Children Props/Home"
// import Dialog from "./Topic 5 Synthetic event/Dialog";
// import Counter from "./Topic 6 State and useState/Counter";
import Home from "./Topic 1 Compnents/Home";
const App = () => {
  return (
    <div id="app">
      <h1>App Component</h1>
      {/* Here we are using Home component inside App component. This is called Component composition. */}
      <Home />
      {/* <Home /> */}
      {/* <Dialog /> */}
      {/* <Counter /> */}
    </div>
  );
};

export default App;