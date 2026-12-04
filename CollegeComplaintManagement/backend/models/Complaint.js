import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    category: {
        type: String,
        enum: ["Facilities", "Classroom", "Campus Services"],
        required: true
    },

    image: {
        type: String,
        default: ""
    },

    submittedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Resolved"],
        default: "Pending"
    }

}, { timestamps: true });

const Complaint = mongoose.model("Complaint", complaintSchema);

export default Complaint;