// const mongoose = require('mongoose');

// const Schema = mongoose.Schema;


// const studentSchema = new Schema({
//   fname: String,
//   lname: String,

// });

// const STUDENT = mongoose.model('student', studentSchema);
// module.exports = STUDENT;


const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    fname: String,
    lname: String,
    subject1: String,
    subject2: String,
    subject3: String
});

module.exports = mongoose.model('student', studentSchema);