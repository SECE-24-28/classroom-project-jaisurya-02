const express = require('express');
const { getStudents, createStudent } = require('../controller/studentsController');
const router = express.Router();    

router.get('/', getStudents);
router.post('/', createStudent);


module.exports = router;