let arr = []
const getComplaints = (req,res)=>{
    res.send(arr);
}

const postComplaints = (req,res)=>{
    const newcomplaints = req.body;
    if(arr.find(u=>u.id == newcomplaints.id)){
       return res.status(404).send("user is already exist");
    }
    arr.push(newcomplaints);
    res.send("complaints added");
}

const putComplaints = (req,res)=>{
    const id = Number(req.params.id);
    arr = arr.map(u=>u.id == id ? {
        ...req.body
    }:u)
    res.send("complaints updated");
}

const deleteComplaints = (req,res)=>{
    const id = Number(req.params.id);
    arr = arr.filter(u=>u.id != id);
    res.send("complaints deleted");
}

export default {getComplaints,postComplaints,putComplaints,deleteComplaints};