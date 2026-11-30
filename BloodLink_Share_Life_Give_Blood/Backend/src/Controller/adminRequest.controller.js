const BloodRequest = require('../Model/BloodRequest.model');
const DonationSchedule = require('../Model/DonationSchedule.model');


// get All Patient Request
const getAllPatientRequest = async (req, res) => {

    try {
        const request = await BloodRequest.find().populate("patient", "name email").sort({ createdAt: -1 });
        res.status(200).json({
            count: request.length,
            request
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }

}

//get single Patient request 
const getsinglePatientRequest = async (req, res) => {
    try {
        const { id } = req.params;

        const request = await BloodRequest.findById(id).populate("patient", "name email");

        if (!request) {
            res.status(400).json({ message: " Invalid Request Id" });
        }
        res.status(200).json({ request })

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//get all Donation Request
const getAllDonationRequest = async (req, res) => {
    try {

        const donationRequest = await DonationSchedule.find().populate("donor", "name email");
        res.status(200).json({
            count: donationRequest.length,
            donationRequest
        })

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//get single Donation request
const getsingleDonationRequest = async (req, res) => {
    try {
    
        const { id } = req.params;
        const donationRequest = await DonationSchedule.findById(id).populate("donor", "name email");

        if (!donationRequest) {
            res.status(400).json({
                message: "Invalid Donor Id"
            })
        }
        res.status(200).json({ donationRequest })
        
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = { getAllPatientRequest, getsinglePatientRequest, getAllDonationRequest, getsingleDonationRequest }
