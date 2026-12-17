const express = require('express')
const app = express()

const port = 3000
app.use(express.json())


const users = [{
    id:1 , username:"hazem",email:"hazem@gmail.com",pass:"1234",
    id:2 , username:"chazem",email:"chcazem@gmail.com",pass:"1234"
}]


app.post("/singup",(req,res)=>{
    const {username,age,email,pass,comfirpass} = req.body;

    if(!username || !age ==undefined ||!email ||!pass ) {
        return res.status(400).json({message :"all Fildes"})
    }


    if(pass !==comfirpass){
        return res.status(400).json({message:"NOT THE SAME"})
    }

    
    for (let i = 0; i < users.length; i++) {
        if(users[i].email === email) {
            return res.status(400).json({message:"email already exasits"})
        }
        
    }

    let NewId = 1
    for (let i = 0; i < users.length; i++) {
        if (users[i].id >= NewId) {
            NewId = users[i].id +1;
            
        }
    
    }
users.push({
    id:NewId,
    username,
    age,
    email,
    pass
});

    res.status(201).json({message:"email added"})


})

    //update


app.patch("/users/:id",(req,res)=>{
    const id = Number(req.params.id)
    const {username: name , age ,email} = req.body;
   
   
    for (let i = 0; i < users.length; i++) {
        if(users[i].id !== id){
            continue;
        }


        if(name !== undefined) users[i].username = name;
        if(age !==undefined) users[i].age = age; 

        return res.status(200).json({message:"user apdate succffuly"})
    }


    return res.status(404).json({message :"user id not found"})

})

//deleted 

function deletusers(req,res) {
    const id = Number(req.params.id) || req.body;
    const kept = [];

    let deleted = false;
    
    for (let i = 0; i < users.length; i++) {
        if(users[i].id ===id){
            deleted=true;
        
    } else{
        kept.push(users[i])
    }
}
 
    if(!deleted){
        return res.status(404).json({message:"user not found"})
    }

users =kept;

    res.status(200).json({message:"user deleted"})

    
}

app.delete("/users/:id",deletusers)
app.delete("/users",deletusers)





app.get("/user/getByName", (req, res) => {
    const { name } = req.query


    for (let i = 0; i < users.length; i++) {
        if (name !== undefined && users[i].name === name) {
            const { id, name, age, email } = users[i]
            return res.status(200).json({ id, name, age, email })
        }
    }

    res.status(404).json({ message: "User name not found." })
})







app.listen(port,()=>{
    console.log("server is running on port" , port);
    
})
