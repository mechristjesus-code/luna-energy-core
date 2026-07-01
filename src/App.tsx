import {useEffect,useState} from "react";


function App(){

const [battery,setBattery]=useState(0);
const [virtual,setVirtual]=useState(0);


useEffect(()=>{

setInterval(()=>{

fetch("http://127.0.0.1:8080/status")
.then(r=>r.json())
.then(d=>{

setBattery(d.battery);
setVirtual(d.virtual);

})

},3000)


},[])



return (

<div>

<h1>
LUNA ENERGY CORE
</h1>


<h2>
Battery
</h2>

<h1>
{battery}%
</h1>


<h2>
Virtual Flow
</h2>

<h1>
{virtual}%
</h1>


<button>
Open Boxes
</button>


</div>

)

}


export default App;
