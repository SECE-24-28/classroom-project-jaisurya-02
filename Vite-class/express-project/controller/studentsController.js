const Student = require('../models/Student');

module.exports.getStudents = async (req, res) => {
    const students = await Student.find();
    if(students) {
        res.status(200).json(students);
    } else{
        res.status(404).json({ error: 'Students Not Found' });
    }
}
module.exports.createStudent = async (req, res) => {
    try{
        const {name , age , roll_no , class:std}=req.body;
        const student=await Student.create({name,age,roll_no,class:std});
        res.status(201).json({message:"Student Created Successfully",student});
    }catch(error){
        res.status(400).json({error: error.message});
    }
};