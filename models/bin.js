const mongoose = require('mongoose');
const { Schema } = mongoose;
const binSchema= new Schema({
    type: {
        type: String,
        required: true,
        default: 'Post',
    },
    dataObject: {
        type: Object,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }
})
module.exports = mongoose.model('bin', binSchema);