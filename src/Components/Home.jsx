export default function Home(props){
    return(
        <>
            <h1>Heloo this is my Home page</h1>
            <h2>Hello my name is {props.name} my age is {props.age} and I am from {props.address}</h2>
        </>
    )
}