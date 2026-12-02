import Card from './Card'
const Home = () => {
  return (
    <div> 
       // Children props are used to pass data from parent component(when the parent component renders the child component) to child component 
        <Card>Children Props
            <h1>Shudhanshu</h1>
        </Card>
    </div>
  )
}
export default Home;