import { NewProject } from "./Components/NewProject";
import { NoProjectSelected } from "./Components/NoProjectSelected";
import { SideBar } from "./Components/SideBar";
import {useState} from "react"
import { SelectedProject } from "./Components/SelectedProject";

function App() {
  const [ProjectState,setProjectState] = useState(
    {SelectedProjectId : undefined,
     projects : [],
     tasks:[]}    // no projects avaliable // 
    )

    function AddTask(text){
      setProjectState(prevState =>{
        const taskId = Math.random()
        const newTask = {
          text:text,
          projectId :prevState.SelectedProjectId,   // addind task to the corresspounding projects//
          id : taskId
        }
        return{
          ...prevState,
          tasks :[newTask,...prevState.tasks],
        }

        
      })
      

    }

    function DeletingTask(id){
      setProjectState(prevState => {
        return {
          ...prevState,
          tasks : prevState.tasks.filter(                //Deleting task from tasks array and from UI //
            (task) => task.id !== id
          )
        }
      })

    }

    function handleSelectProject(id){
      setProjectState(prevState => {
        return {
          ...prevState,                 //selecting the project from the side bar for the display in UI//
          SelectedProjectId : id   
        }
      })

    }

    function startProject(){
      setProjectState(prevState => {
        return {
          ...prevState,
          SelectedProjectId : null   // starting to add a new project //
        }
      })
    }

    function handleStartedAddProject (projectData){
      setProjectState(prevState =>{
        const newProject = {
          ...projectData,
          id : Math.random()         // adding new projects to the application //
        }
        return{
          ...prevState,
          projects :[...prevState.projects,newProject],
          SelectedProjectId : undefined
        }

        
      })
    }

    function handleCancel(){
      setProjectState(prevState => {
        return {
          ...prevState,
          SelectedProjectId : undefined   // Cancelling the project ui //
        }
      })
    }

    function handleDelete(){
      setProjectState(prevState => {
        return {
          ...prevState,
          SelectedProjectId : undefined,  // starting to add a new project //
          projects : prevState.projects.filter(
            (project) => project.id !== prevState.SelectedProjectId
          )
        }
      })
      
    }

    console.log(ProjectState)

    const selectedProject = ProjectState.projects.find(project => project.id === ProjectState.SelectedProjectId)
      
    let Content = <SelectedProject 
    project={selectedProject} 
    onDelete={handleDelete}
    onAddTask={AddTask}
    onDeleteTask={DeletingTask}
    tasks={ProjectState.tasks}/>

    if (ProjectState.SelectedProjectId === null){
      Content = (
        <NewProject onAdd={handleStartedAddProject} onCancel={handleCancel}/>
      )
    } else if (ProjectState.SelectedProjectId === undefined){
      Content = (
        <NoProjectSelected onStart={startProject}/>
      )
    }
    

   


    
  
  return (
    <main className="h-screen my-8 flex gap-8">
      <SideBar onStart = {startProject} projects ={ProjectState.projects} onSelect={handleSelectProject} SelectedProjectId = {ProjectState.SelectedProjectId}/>
      {Content}
    </main>
  );
}

export default App;
