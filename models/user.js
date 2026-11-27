const mongoose = require('mongoose');
const { Schema } = mongoose;
const userSchema= new Schema({
    fullName: {
        type: String,
        required: true,
        default: 'Guest',
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    mobile: {
        type: String,
        required: true,
        unique: true,
    },
    salary: {
        type: Number,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'blocked'],
        default: 'inactive',
    },
})
module.exports = mongoose.model('User', userSchema);