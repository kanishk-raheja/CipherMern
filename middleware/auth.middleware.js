const auth = (req,res,next)=>{
    if(req.params.userid!=1){
       return res.status(401).send("unauthorized access");
    }
    console.log("authorized access");
    next();
}

export default auth;