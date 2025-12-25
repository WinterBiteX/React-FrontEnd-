import { useState } from "react"
import { TabButton } from "./TabButton"
import { EXAMPLES } from "../data"
import { Section } from "./Section" 
import { Tab } from "./Tab"



export default function Examples(){
    const[selectedTopic,setSelectedTopic]=useState(null)
        function clickHandle(selected){
          setSelectedTopic(selected)
        }
        let tabcontent = <p>Please select a Topic.</p>
        if (selectedTopic){
          tabcontent=(<div id='tab-content'>
          <h3>{EXAMPLES[selectedTopic].title}</h3>
          <p>{EXAMPLES[selectedTopic].description}</p>
          <pre>
            <code>
            {EXAMPLES[selectedTopic].code}
            </code>
          </pre>
        </div>)
        };
    return(
    <Section name="Example" id="examples">
      <Tab 
      button={
      <>
      <TabButton isSelected={selectedTopic === "components"} onClick={()=>clickHandle('components')}>Components</TabButton>
      <TabButton isSelected={selectedTopic === "jsx"} onClick={()=>clickHandle('jsx')}>JSX</TabButton>
      <TabButton isSelected={selectedTopic === "props"} onClick={()=>clickHandle('props')}>Props</TabButton>
      <TabButton isSelected={selectedTopic === "state"} onClick={()=>clickHandle('state')}>State</TabButton>
      </>
      }>{tabcontent}</Tab>
      
      
      </Section>
    );

};