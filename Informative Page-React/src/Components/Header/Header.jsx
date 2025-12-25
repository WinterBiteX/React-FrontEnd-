const reactDescription=['Fundemental','Crucial','Core']
const ImgDesc="src/assets/react-core-concepts.png"
import "./Header.css"
function getRandom(max){
  return Math.floor(Math.random() * (max+1));
}
 export default function Header(){
    const rand = getRandom(2)
    const desc = reactDescription[rand]
    return (<header>
      <img src={ImgDesc} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>
        {desc} React concepts you will need for almost any app you are
        going to build!
      </p>
    </header>);
  }