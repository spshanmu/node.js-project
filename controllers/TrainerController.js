const Trainer = require("../Models/TrainerModel");

  const getTrainer = async (req,res)=>{
    try{
        let result = {}
        if (req.query.name){
            result = await Trainer.find({name:req.query.name});
            res.send({
                data: result,
            });
        }
        else{
            result = await Trainer.find();
            res.send({
                data: result,
                message : "data sent"
            });
        }
    }catch(err){
        res.send(err);
    }
  }


  const addTrainer = async (req,res)=>{
    try{

        let data = req.body
        const addtrainer = new Student(data)
        await addtrainer.save()
        
        res.send({
            data : addtrainer,
            message : "data received"
        })
    }catch(err){
        res.send(err)
    }
  }

  const updateTrainer = async(req,res)=>{
    try{
        let id = req.params.id
        let updatedtrainerdata = req.body
        let trainer = await Trainer.findByIdAndUpdate(id,updatedtrainerdata,{new:true})

        res.send({
            data: trainer,
            message : "data updates successfully"
        })
    }catch(err){
        res.send(err)
    }
  }
  
  const deleteTrainer = async(req,res)=>{
    try{
        let id = req.query.id

        let deletetrainer = await Trainer.findByIdAndDelete(id)

        res.send({
            message : "data deleted successfully"
        })
    }catch(err){
        res.send(err)
    }

  }


  module.exports={getTrainer,addTrainer,updateTrainer,deleteTrainer};