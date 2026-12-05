const { tasks } = require('./task.json'); 
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
let nextId = tasks.length + 1;
app.post("/tasks",(req,res)=>{
const{title,description,completed} = req.body
 if(
     typeof title !="string" || title.trim() === "" ||
     typeof description !="string" || description.trim() === "" ||
     typeof completed != "boolean" 
 ){
    return res.status(400).json({error:"title(strings) , description(strings) , completed(boolean) "})
 }
 const newTask = { id: nextId++, title, description, completed };
 tasks.push(newTask);
 res.status(201).json(newTask);
})
 app.get("/tasks",(req,res)=>{
    res.status(200).json(tasks);
 });
 
 app.get("/tasks/:id",(req,res)=>{
    const id= Number(req.params.id);
    const task = tasks.find(t=>t.id===id);
    if(!task){
        return res.status(404).json({error:"task not found"});
    }
    res.status(200).json(task);
 })
app.put("/tasks/:id",(req,res)=>{
    const id  = Number(req.params.id);
    const task = tasks.find(t => t.id===id);

    if(!task){
        return res.status(404).json({error:"task is not found"});
    }
    const{title,description,completed}=req.body

    if(
        typeof title !="string" || title.trim() ===""||
        typeof description !="string" || description.trim() === "" ||
        typeof completed !="boolean"
    ){
        return res.status(400).json({error:"title(strings) , description(strings) , completed(boolean) "})
    }

    task.title = title;
    task.description=description;
    task.completed=completed;
    
    return res.status(200).json(task);
})
app.delete("/tasks/:id",(req,res)=>{
    const id = Number(req.params.id);
    const index = tasks.findIndex(t=>t.id===id);
    if(index===-1){
        return res.status(404).json({error:"task not found"})
    }
    const deleted  = tasks.splice(index,1)[0]
    res.status(200).json(deleted);
})

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});
app.listen(port, (err) => {
    if (err) {
        return console.log('Something bad happened', err);
    }
    console.log(`Server is listening on ${port}`);
});



module.exports = app;