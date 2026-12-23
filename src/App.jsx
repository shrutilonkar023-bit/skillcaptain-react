import Home from "./Components/Home";

export default function App(){
    return(
      <>
        <h1>Hello Shruti</h1>
        <p>how are you???</p>
        <Home name="shruti" age={20} address="Gwalior"></Home>
        <Home name="shivani" age={21} address="Delhi"></Home>
      </>
    )
}