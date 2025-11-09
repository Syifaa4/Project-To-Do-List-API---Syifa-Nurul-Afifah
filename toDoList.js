const express = require ('express');

const app = express()
const port = 8000

app.use(express.json());

//untuk menjalankan server
app.listen(port, ()=>{
    console.log(`Server run at http://localhost:${port}`);
});

let tasks = [
    {
        id: 1,
        taskToDo: "Membuat video Persentasi"
    },
    {
        id: 2,
        taskToDo: "Mengerjakan tugas Wireframe"
    },
    {
        id: 3,
        taskToDo: "Mencuci Baju"
    },            
]

app.get('/', (req, res) => {
    res.send('<h1>Welcome to To-Do List API</h1>');
});

//POST: Membuat Tugas Baru
app.post('/tasks', (req, res) =>{
    try{
        const newTask = {
            id: tasks.length + 1,
            taskToDo: req.body.taskToDo
        };

        if(!newTask.taskToDo){
            throw new Error("Task name is required");
        }

        tasks.push(newTask);
        res.status(201).send({ message: " Task added successfully", data: newTask});
    } catch (err){
        res.status(400).send({ error: err.message}); // 400:Bad Request → terjadi kalau data/request dari client tidak valid
        }
});

//GET: Lihat daftar semua tugas
app.get('/tasks', (req, res) =>{
    res.send(tasks);
});

//GET/tasks/:id - Melihat tugas tertentu berdasarkan ID
app.get('/tasks/:id', (req, res)=> {
    try{
    console.log(req.params)
            
        let task = tasks.filter(task=> {
            if(task.id ==  req.params.id){
                return task
            }
        })
        if(!task[0]){
            throw new Error(`Task with ID ${req.params.id} not found`);
        }
        res.send(task[0]);
        
    }catch(err){
        console.log(err.message);
        res.status(404).send({error: err.message}); //404:kalau data yang diminta tidak ditemukan
    }
});

//PUT: Mengupdate tugas baru berdasarkan ID
app.put('/tasks/:id', (req, res) =>{
    try{
        let task = tasks.filter(t => t.id == req.params.id);

        if(!task[0]){
            throw new Error("Task not found!");
        }
        task[0].taskToDo = req.body.taskToDo || task[0].taskToDo;
        res.send ({ message: "Task updated successfully", data: task[0]});
    }catch(err){
        res.status(404).send({error: err.message});
    }
});

//DELETE: Menghapus tugas berdasarkan ID
app.delete('/tasks/:id', (req, res) => {
    try{
        let task = tasks.filter(t => t.id == req.params.id);
        if (!task[0]){
            throw new Error ("Task not found")
        }

        tasks = tasks.filter(t => t.id != req.params.id);
        res.send({message: "Task deleted successfully", data: task[0]});

    }catch (err){
        res.status(404).send({error: err.message});
    }
});

